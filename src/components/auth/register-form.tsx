import { useState } from "react"
import { Link } from "react-router"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function RegisterForm() {
  const { register } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [generalError, setGeneralError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setGeneralError("")

    if (!name.trim() || !email.trim() || !password.trim() || !passwordConfirmation.trim()) {
      setErrors({ form: ["Semua field wajib diisi"] })
      return
    }

    if (password !== passwordConfirmation) {
      setErrors({ password_confirmation: ["Konfirmasi password tidak cocok"] })
      return
    }

    setLoading(true)
    try {
      await register({ name, email, password, password_confirmation: passwordConfirmation })
    } catch (err: unknown) {
      const error = err as { response?: { status: number; data: { errors?: Record<string, string[]>; message?: string } } }
      if (error.response?.status === 422 && error.response.data.errors) {
        setErrors(error.response.data.errors)
      } else {
        setGeneralError(error.response?.data?.message || "Gagal terhubung ke server")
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
          <Label htmlFor="name">Nama</Label>
          <Input
            id="name"
            type="text"
            placeholder="Nama lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            disabled={loading}
          />
          {errors.name && (
            <p className="text-xs text-destructive">{errors.name[0]}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="reg-email">Email</Label>
          <Input
            id="reg-email"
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
          <Label htmlFor="reg-password">Password</Label>
          <Input
            id="reg-password"
            type="password"
            placeholder="Minimal 8 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            disabled={loading}
          />
          {errors.password && (
            <p className="text-xs text-destructive">{errors.password[0]}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password-confirmation">Konfirmasi Password</Label>
          <Input
            id="password-confirmation"
            type="password"
            placeholder="Ulangi password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            aria-invalid={!!errors.password_confirmation}
            disabled={loading}
          />
          {errors.password_confirmation && (
            <p className="text-xs text-destructive">{errors.password_confirmation[0]}</p>
          )}
        </div>

        {errors.form && (
          <p className="text-xs text-destructive">{errors.form[0]}</p>
        )}

        <Button type="submit" disabled={loading} className="mt-2 w-full">
          {loading ? "Mendaftar..." : "Daftar"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Sudah punya akun?{" "}
          <Link to="/login" className="font-medium text-primary underline underline-offset-4 hover:text-primary/80">
            Masuk
          </Link>
        </p>
      </div>
    </form>
  )
}
