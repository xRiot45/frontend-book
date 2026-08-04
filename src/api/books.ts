import apiClient from "./client"
import type { Book, BookFormInput } from "@/types/book"

type ApiResponse<T> = {
  success: boolean
  data: T
}

export async function getBooks(): Promise<ApiResponse<Book[]>> {
  const { data } = await apiClient.get<ApiResponse<Book[]>>("/books")
  return data
}

export async function getBook(id: number): Promise<ApiResponse<Book>> {
  const { data } = await apiClient.get<ApiResponse<Book>>(`/books/${id}`)
  return data
}

export async function createBook(
  input: BookFormInput
): Promise<ApiResponse<Book>> {
  const { data } = await apiClient.post<ApiResponse<Book>>("/books", input)
  return data
}

export async function updateBook(
  id: number,
  input: Partial<BookFormInput>
): Promise<ApiResponse<Book>> {
  const { data } = await apiClient.put<ApiResponse<Book>>(`/books/${id}`, input)
  return data
}

export async function deleteBook(id: number): Promise<void> {
  await apiClient.delete(`/books/${id}`)
}
