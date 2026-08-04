import { describe, it, expect, beforeEach, vi } from "vitest"
import type { AuthResponse, MeResponse } from "@/types/auth"

const mockUser = { id: 1, name: "Test User", email: "test@example.com" }
const authResponse: AuthResponse = {
  success: true,
  data: { user: mockUser, token: "jwt-token-abc" },
}
const meResponse: MeResponse = { success: true, data: mockUser }

const mockApiClient = {
  post: vi.fn(),
  get: vi.fn(),
}

vi.mock("@/api/client", () => ({ default: mockApiClient }))

describe("auth API", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("login — mengirim POST /login dan return AuthResponse", async () => {
    mockApiClient.post.mockResolvedValue({ data: authResponse })

    const { login } = await import("@/api/auth")
    const result = await login({ email: "test@example.com", password: "secret" })

    expect(mockApiClient.post).toHaveBeenCalledWith("/login", {
      email: "test@example.com",
      password: "secret",
    })
    expect(result).toEqual(authResponse)
  })

  it("register — mengirim POST /register dan return AuthResponse", async () => {
    mockApiClient.post.mockResolvedValue({ data: authResponse })

    const { register } = await import("@/api/auth")
    const result = await register({
      name: "New User",
      email: "new@example.com",
      password: "secret123",
      password_confirmation: "secret123",
    })

    expect(mockApiClient.post).toHaveBeenCalledWith("/register", {
      name: "New User",
      email: "new@example.com",
      password: "secret123",
      password_confirmation: "secret123",
    })
    expect(result).toEqual(authResponse)
  })

  it("logout — mengirim POST /logout", async () => {
    mockApiClient.post.mockResolvedValue({ data: {} })

    const { logout } = await import("@/api/auth")
    await logout()

    expect(mockApiClient.post).toHaveBeenCalledWith("/logout")
  })

  it("getMe — mengirim GET /me dan return MeResponse", async () => {
    mockApiClient.get.mockResolvedValue({ data: meResponse })

    const { getMe } = await import("@/api/auth")
    const result = await getMe()

    expect(mockApiClient.get).toHaveBeenCalledWith("/me")
    expect(result).toEqual(meResponse)
  })
})
