export type Book = {
  id: number
  title: string
  author: string
  publication_year: number
  publisher: string | null
  created_at: string
  updated_at: string
}

export type BookFormInput = {
  title: string
  author: string
  publication_year: number | string
  publisher: string
}
