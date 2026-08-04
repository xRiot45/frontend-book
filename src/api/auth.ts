import apiClient from "./client"
import type { AuthResponse, LoginInput, MeResponse, RegisterInput } from "@/types/auth"

export async function login(input: LoginInput): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>("/login", input)
  return data
}

export async function register(input: RegisterInput): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>("/register", input)
  return data
}

export async function logout(): Promise<void> {
  await apiClient.post("/logout")
}

export async function getMe(): Promise<MeResponse> {
  const { data } = await apiClient.get<MeResponse>("/me")
  return data
}
