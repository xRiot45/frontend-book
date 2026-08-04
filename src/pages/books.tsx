import { useState } from "react"
import { deleteBook } from "@/api/books"
import { Header } from "@/components/layout/header"
import { BookList } from "@/components/books/book-list"
import { BookForm } from "@/components/books/book-form"
import { DeleteConfirmDialog } from "@/components/books/delete-confirm-dialog"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import type { Book } from "@/types/book"

export default function BooksPage() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [formOpen, setFormOpen] = useState(false)
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Book | null>(null)

  const handleEdit = (book: Book) => {
    setSelectedBook(book)
    setFormOpen(true)
  }

  const handleDelete = (book: Book) => {
    setDeleteTarget(book)
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    await deleteBook(deleteTarget.id)
    setDeleteTarget(null)
    setRefreshKey((k) => k + 1)
  }

  const handleAdd = () => {
    setSelectedBook(null)
    setFormOpen(true)
  }

  const handleSuccess = () => {
    setRefreshKey((k) => k + 1)
  }

  const handleClose = () => {
    setFormOpen(false)
    setSelectedBook(null)
  }

  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1 p-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-lg font-medium">Daftar Buku</h1>
              <p className="text-sm text-muted-foreground">
                Kelola koleksi buku Anda
              </p>
            </div>
            <Button size="sm" onClick={handleAdd}>
              <PlusIcon className="size-3.5" />
              Tambah Buku
            </Button>
          </div>
          <BookList
            refreshKey={refreshKey}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>

      <BookForm
        book={selectedBook}
        open={formOpen}
        onClose={handleClose}
        onSuccess={handleSuccess}
      />

      <DeleteConfirmDialog
        book={deleteTarget}
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  )
}
