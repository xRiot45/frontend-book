import { useCallback, useEffect, useState } from "react"
import { getBooks } from "@/api/books"
import type { Book } from "@/types/book"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Loader2Icon, PencilIcon, Trash2Icon, BookOpenIcon } from "lucide-react"

type BookListProps = {
  refreshKey: number
  onEdit: (book: Book) => void
  onDelete: (book: Book) => void
}

export function BookList({ refreshKey, onEdit, onDelete }: BookListProps) {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchBooks = useCallback(async () => {
    setLoading(true)
    setError("")
    try {
      const res = await getBooks()
      setBooks(res.data)
    } catch {
      setError("Gagal memuat data buku")
    } finally {
      setLoading(false)
    }
  }, [])

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    fetchBooks()
  }, [fetchBooks, refreshKey])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2Icon className="size-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 py-16">
        <p className="text-sm text-destructive">{error}</p>
        <Button variant="outline" size="sm" onClick={fetchBooks}>
          Coba Lagi
        </Button>
      </div>
    )
  }

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16">
        <BookOpenIcon className="size-10 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">Belum ada data buku</p>
        <p className="text-xs text-muted-foreground">
          Klik tombol "Tambah Buku" untuk menambahkan buku pertama
        </p>
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">No</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Author</TableHead>
          <TableHead>Year</TableHead>
          <TableHead>Publisher</TableHead>
          <TableHead className="w-24 text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {books.map((book, index) => (
          <TableRow key={book.id}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {index + 1}
            </TableCell>
            <TableCell className="font-medium">{book.title}</TableCell>
            <TableCell>{book.author}</TableCell>
            <TableCell>
              <Badge variant="outline">{book.publication_year}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">
              {book.publisher || "—"}
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => onEdit(book)}
                >
                  <PencilIcon className="size-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => onDelete(book)}
                >
                  <Trash2Icon className="size-3.5 text-destructive" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
