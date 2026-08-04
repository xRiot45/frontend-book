import { Navigate, Outlet, Route, Routes } from "react-router"
import { Loader2Icon } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import LoginPage from "@/pages/login"
import RegisterPage from "@/pages/register"
import BooksPage from "@/pages/books"

function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2Icon className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/books" element={<BooksPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/books" replace />} />
    </Routes>
  )
}

export default App
