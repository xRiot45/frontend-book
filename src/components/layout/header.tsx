import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { LogOutIcon, BookOpenIcon } from "lucide-react"

export function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="flex h-12 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <BookOpenIcon className="size-4 text-primary" />
          <span className="text-sm font-medium">Book Manager</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">{user?.name}</span>
          <Separator orientation="vertical" className="h-4" />
          <Button variant="ghost" size="xs" onClick={logout}>
            <LogOutIcon className="size-3.5" />
            <span>Keluar</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
