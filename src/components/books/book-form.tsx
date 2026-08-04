import { useEffect, useState } from "react"
import { createBook, updateBook } from "@/api/books"
import type { Book } from "@/types/book"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type BookFormProps = {
  book?: Book | null
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export function BookForm({ book, open, onClose, onSuccess }: BookFormProps) {
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [publicationYear, setPublicationYear] = useState("")
  const [publisher, setPublisher] = useState("")
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [generalError, setGeneralError] = useState("")
  const [loading, setLoading] = useState(false)

  const isEdit = !!book

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (open) {
      if (book) {
        setTitle(book.title)
        setAuthor(book.author)
        setPublicationYear(String(book.publication_year))
        setPublisher(book.publisher || "")
      } else {
        setTitle("")
        setAuthor("")
        setPublicationYear("")
        setPublisher("")
      }
      setErrors({})
      setGeneralError("")
    }
  }, [open, book])
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setGeneralError("")

    if (!title.trim() || !author.trim() || !publicationYear.trim()) {
      setErrors({ form: ["Title, Author, dan Publication Year wajib diisi"] })
      return
    }

    const payload = {
      title: title.trim(),
      author: author.trim(),
      publication_year: Number(publicationYear),
      publisher: publisher.trim() || undefined,
    }

    setLoading(true)
    try {
      if (isEdit && book) {
        await updateBook(book.id, payload)
      } else {
        await createBook(payload as { title: string; author: string; publication_year: number; publisher: string })
      }
      onSuccess()
      onClose()
    } catch (err: unknown) {
      const error = err as { response?: { status: number; data: { errors?: Record<string, string[]>; message?: string } } }
      if (error.response?.status === 422 && error.response.data.errors) {
        setErrors(error.response.data.errors)
      } else {
        setGeneralError(error.response?.data?.message || "Gagal menyimpan data")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose() }}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Buku" : "Tambah Buku"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Perbarui data buku yang dipilih" : "Isi data buku baru"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} id="book-form">
          <div className="flex flex-col gap-4">
            {generalError && (
              <div className="rounded-2xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {generalError}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="Judul buku"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-invalid={!!errors.title}
                disabled={loading}
              />
              {errors.title && (
                <p className="text-xs text-destructive">{errors.title[0]}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="author">Author</Label>
              <Input
                id="author"
                placeholder="Nama penulis"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                aria-invalid={!!errors.author}
                disabled={loading}
              />
              {errors.author && (
                <p className="text-xs text-destructive">{errors.author[0]}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="year">Publication Year</Label>
              <Input
                id="year"
                type="number"
                placeholder="Tahun terbit"
                value={publicationYear}
                onChange={(e) => setPublicationYear(e.target.value)}
                aria-invalid={!!errors.publication_year}
                disabled={loading}
              />
              {errors.publication_year && (
                <p className="text-xs text-destructive">{errors.publication_year[0]}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="publisher">Publisher</Label>
              <Input
                id="publisher"
                placeholder="Nama penerbit (opsional)"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                disabled={loading}
              />
              {errors.publisher && (
                <p className="text-xs text-destructive">{errors.publisher[0]}</p>
              )}
            </div>

            {errors.form && (
              <p className="text-xs text-destructive">{errors.form[0]}</p>
            )}
          </div>
        </form>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Batal
          </Button>
          <Button type="submit" form="book-form" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
