import { useState } from "react"
import { Link } from "react-router"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LoginForm() {
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [generalError, setGeneralError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setGeneralError("")

    if (!email.trim() || !password.trim()) {
      setErrors({ form: ["Email dan password wajib diisi"] })
      return
    }

    setLoading(true)
    try {
      await login({ email, password })
    } catch (err: unknown) {
      const error = err as { response?: { status: number; data: { errors?: Record<string, string[]>; message?: string } } }
      if (error.response?.status === 422 && error.response.data.errors) {
        setErrors(error.response.data.errors)
      } else if (error.response?.status === 401) {
        setGeneralError(error.response.data.message || "Email atau password salah")
      } else {
        setGeneralError("Gagal terhubung ke server")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-4">
        {generalError && (
          <div className="rounded-2xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {generalError}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            disabled={loading}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email[0]}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            disabled={loading}
          />
          {errors.password && (
            <p className="text-xs text-destructive">{errors.password[0]}</p>
          )}
        </div>

        {errors.form && (
          <p className="text-xs text-destructive">{errors.form[0]}</p>
        )}

        <Button type="submit" disabled={loading} className="mt-2 w-full">
          {loading ? "Masuk..." : "Masuk"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Belum punya akun?{" "}
          <Link to="/register" className="font-medium text-primary underline underline-offset-4 hover:text-primary/80">
            Daftar
          </Link>
        </p>
      </div>
    </form>
  )
}
