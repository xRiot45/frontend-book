import { describe, it, expect, beforeEach, vi } from "vitest"
import type { Book } from "@/types/book"

const mockBook: Book = {
  id: 1,
  title: "Test Book",
  author: "Test Author",
  publication_year: 2024,
  publisher: "Test Publisher",
  created_at: "2024-01-01T00:00:00.000Z",
  updated_at: "2024-01-01T00:00:00.000Z",
}

const mockApiClient = {
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
}

vi.mock("@/api/client", () => ({ default: mockApiClient }))

describe("books API", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("getBooks — mengirim GET /books dan return array Book", async () => {
    mockApiClient.get.mockResolvedValue({ data: { success: true, data: [mockBook] } })

    const { getBooks } = await import("@/api/books")
    const result = await getBooks()

    expect(mockApiClient.get).toHaveBeenCalledWith("/books")
    expect(result.data).toEqual([mockBook])
  })

  it("getBook — mengirim GET /books/:id", async () => {
    mockApiClient.get.mockResolvedValue({ data: { success: true, data: mockBook } })

    const { getBook } = await import("@/api/books")
    const result = await getBook(1)

    expect(mockApiClient.get).toHaveBeenCalledWith("/books/1")
    expect(result.data).toEqual(mockBook)
  })

  it("createBook — mengirim POST /books", async () => {
    mockApiClient.post.mockResolvedValue({ data: { success: true, data: mockBook } })

    const { createBook } = await import("@/api/books")
    const input = { title: "New Book", author: "Author", publication_year: 2025, publisher: "Pub" }
    const result = await createBook(input)

    expect(mockApiClient.post).toHaveBeenCalledWith("/books", input)
    expect(result.data).toEqual(mockBook)
  })

  it("updateBook — mengirim PUT /books/:id", async () => {
    mockApiClient.put.mockResolvedValue({ data: { success: true, data: { ...mockBook, title: "Updated" } } })

    const { updateBook } = await import("@/api/books")
    const input = { title: "Updated" }
    const result = await updateBook(1, input)

    expect(mockApiClient.put).toHaveBeenCalledWith("/books/1", input)
    expect(result.data.title).toBe("Updated")
  })

  it("deleteBook — mengirim DELETE /books/:id", async () => {
    mockApiClient.delete.mockResolvedValue({})

    const { deleteBook } = await import("@/api/books")
    await deleteBook(1)

    expect(mockApiClient.delete).toHaveBeenCalledWith("/books/1")
  })
})
