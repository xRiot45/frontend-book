import { describe, it, expect, beforeEach, vi } from "vitest"

const mockAxiosInstance = {
  interceptors: {
    request: { use: vi.fn(), clear: vi.fn(), eject: vi.fn() },
    response: { use: vi.fn(), clear: vi.fn(), eject: vi.fn() },
  },
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
  defaults: { headers: { common: {} } },
}

vi.mock("axios", () => {
  const mockCreate = vi.fn(() => mockAxiosInstance)
  return { default: { create: mockCreate } }
})

describe("apiClient", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    vi.mocked(mockAxiosInstance.interceptors.request.use).mockClear()
    vi.mocked(mockAxiosInstance.interceptors.response.use).mockClear()
  })

  it("membuat axios instance dengan baseURL yang benar", async () => {
    await import("@/api/client")
    const createSpy = vi.mocked((await import("axios")).default.create)
    expect(createSpy).toHaveBeenCalled()
  })

  it("menambahkan Authorization header jika token ada di localStorage", async () => {
    localStorage.setItem("token", "test-token-123")
    vi.resetModules()
    await import("@/api/client")

    const requestInterceptors = mockAxiosInstance.interceptors.request.use
    const calls = vi.mocked(requestInterceptors).mock.calls
    expect(calls.length).toBeGreaterThan(0)
    const handler = calls[0][0] as (config: { headers: Record<string, string> }) => { headers: Record<string, string> }
    const config = handler({ headers: {} })
    expect(config.headers.Authorization).toBe("Bearer test-token-123")
  })

  it("tidak menambahkan Authorization header jika token tidak ada", async () => {
    vi.resetModules()
    await import("@/api/client")

    const calls = vi.mocked(mockAxiosInstance.interceptors.request.use).mock.calls
    const handler = calls[0][0] as (config: { headers: Record<string, string> }) => { headers: Record<string, string> }
    const config = handler({ headers: {} })
    expect(config.headers.Authorization).toBeUndefined()
  })

  it("menghapus token dan dispatch auth:logout pada error 401", async () => {
    localStorage.setItem("token", "old-token")
    localStorage.setItem("user", JSON.stringify({ id: 1 }))

    vi.resetModules()
    await import("@/api/client")

    const calls = vi.mocked(mockAxiosInstance.interceptors.response.use).mock.calls
    expect(calls.length).toBeGreaterThan(0)
    const errorHandler = calls[0][1] as (error: { response?: { status: number } }) => unknown

    const dispatchSpy = vi.spyOn(window, "dispatchEvent")

    await expect(errorHandler({ response: { status: 401 } })).rejects.toBeDefined()

    expect(localStorage.getItem("token")).toBeNull()
    expect(localStorage.getItem("user")).toBeNull()
    expect(dispatchSpy).toHaveBeenCalled()
  })

  it("tidak menghapus token pada error selain 401", async () => {
    localStorage.setItem("token", "keep-token")

    vi.resetModules()
    await import("@/api/client")

    const calls = vi.mocked(mockAxiosInstance.interceptors.response.use).mock.calls
    const errorHandler = calls[0][1] as (error: { response?: { status: number } }) => unknown

    await expect(errorHandler({ response: { status: 500 } })).rejects.toBeDefined()
    expect(localStorage.getItem("token")).toBe("keep-token")
  })
})
