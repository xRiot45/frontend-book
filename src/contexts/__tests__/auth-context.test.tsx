import { describe, it, expect, beforeEach, vi } from "vitest"
import { renderHook, act, waitFor } from "@testing-library/react"

const mockUser = { id: 1, name: "Test User", email: "test@example.com" }
const mockToken = "jwt-mock-token"
const authResponse = {
  success: true,
  data: { user: mockUser, token: mockToken },
}
const meResponse = { success: true, data: mockUser }

const mockAuthApi = {
  login: vi.fn(),
  register: vi.fn(),
  logout: vi.fn(),
  getMe: vi.fn(),
}

vi.mock("@/api/auth", () => mockAuthApi)

describe("AuthContext", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    vi.resetModules()
    mockAuthApi.login.mockReset()
    mockAuthApi.register.mockReset()
    mockAuthApi.logout.mockReset()
    mockAuthApi.getMe.mockReset()
  })

  it("useAuth throws error jika digunakan di luar AuthProvider", async () => {
    const { useAuth } = await import("@/contexts/auth-context")
    const { result } = renderHook(() => {
      try {
        return useAuth()
      } catch (e) {
        return e as Error
      }
    })
    expect(result.current).toBeInstanceOf(Error)
    expect((result.current as Error).message).toBe("useAuth must be used within AuthProvider")
  })

  it("AuthProvider: login menyimpan token dan user", async () => {
    mockAuthApi.login.mockResolvedValue(authResponse)
    mockAuthApi.getMe.mockRejectedValue(new Error("no token yet"))

    const { AuthProvider, useAuth } = await import("@/contexts/auth-context")

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
    })

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.user).toBeNull()

    await act(async () => {
      await result.current.login({ email: "test@example.com", password: "secret" })
    })

    expect(mockAuthApi.login).toHaveBeenCalledWith({ email: "test@example.com", password: "secret" })
    expect(result.current.user).toEqual(mockUser)
    expect(localStorage.getItem("token")).toBe(mockToken)
  })

  it("AuthProvider: register menyimpan token dan user", async () => {
    mockAuthApi.register.mockResolvedValue(authResponse)
    mockAuthApi.getMe.mockRejectedValue(new Error("no token"))

    const { AuthProvider, useAuth } = await import("@/contexts/auth-context")

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
    })

    await waitFor(() => expect(result.current.loading).toBe(false))

    await act(async () => {
      await result.current.register({
        name: "New",
        email: "new@test.com",
        password: "pass",
        password_confirmation: "pass",
      })
    })

    expect(mockAuthApi.register).toHaveBeenCalled()
    expect(result.current.user).toEqual(mockUser)
    expect(localStorage.getItem("token")).toBe(mockToken)
  })

  it("AuthProvider: logout menghapus token dan user", async () => {
    mockAuthApi.getMe.mockResolvedValue(meResponse)
    mockAuthApi.logout.mockResolvedValue(undefined)
    localStorage.setItem("token", mockToken)
    localStorage.setItem("user", JSON.stringify(mockUser))

    const { AuthProvider, useAuth } = await import("@/contexts/auth-context")

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
    })

    await waitFor(() => expect(result.current.user).toEqual(mockUser))
    expect(result.current.loading).toBe(false)

    await act(async () => {
      await result.current.logout()
    })

    expect(result.current.user).toBeNull()
    expect(localStorage.getItem("token")).toBeNull()
    expect(localStorage.getItem("user")).toBeNull()
  })

  it("AuthProvider: loadUser memvalidasi token dari localStorage", async () => {
    mockAuthApi.getMe.mockResolvedValue(meResponse)
    localStorage.setItem("token", mockToken)

    const { AuthProvider, useAuth } = await import("@/contexts/auth-context")

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
    })

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(mockAuthApi.getMe).toHaveBeenCalled()
    expect(result.current.user).toEqual(mockUser)
  })

  it("AuthProvider: loadUser gagal — hapus token", async () => {
    mockAuthApi.getMe.mockRejectedValue(new Error("401"))
    localStorage.setItem("token", "expired-token")
    localStorage.setItem("user", JSON.stringify(mockUser))

    const { AuthProvider, useAuth } = await import("@/contexts/auth-context")

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
    })

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.user).toBeNull()
    expect(localStorage.getItem("token")).toBeNull()
  })

  it("AuthProvider: auth:logout event mengosongkan user", async () => {
    mockAuthApi.getMe.mockResolvedValue(meResponse)
    localStorage.setItem("token", mockToken)

    const { AuthProvider, useAuth } = await import("@/contexts/auth-context")

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
    })

    await waitFor(() => expect(result.current.user).toEqual(mockUser))

    await act(async () => {
      window.dispatchEvent(new Event("auth:logout"))
    })

    expect(result.current.user).toBeNull()
  })

  it("AuthProvider: loading true saat inisialisasi", async () => {
    let resolvePromise: (value: typeof meResponse) => void
    const deferred = new Promise<typeof meResponse>((resolve) => {
      resolvePromise = resolve
    })
    mockAuthApi.getMe.mockReturnValue(deferred)
    localStorage.setItem("token", mockToken)

    const { AuthProvider, useAuth } = await import("@/contexts/auth-context")

    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
    })

    // loading should be true while getMe promise is pending
    await waitFor(() => expect(result.current.loading).toBe(true))

    // resolve getMe, loading should become false
    await act(async () => {
      resolvePromise!(meResponse)
    })

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.user).toEqual(mockUser)
  })
})
