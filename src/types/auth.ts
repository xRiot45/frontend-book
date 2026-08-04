export type User = {
  id: number
  name: string
  email: string
}

export type AuthResponse = {
  success: boolean
  data: {
    user: User
    token: string
  }
}

export type MeResponse = {
  success: boolean
  data: User
}

export type LoginInput = {
  email: string
  password: string
}

export type RegisterInput = {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export type ApiError = {
  response?: {
    status: number
    data: {
      message?: string
      errors?: Record<string, string[]>
    }
  }
}
