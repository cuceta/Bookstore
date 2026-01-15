"use client"

import { useState, useEffect } from "react"
import { BookCard } from "./book-card"
import { type Book, getFeaturedBooks } from "@/lib/books-api"
import { Skeleton } from "@/components/ui/skeleton"
import { BookDetailsModal } from "./book-details-modal"
import { useBookDetails } from "@/hooks/use-book-details"

export function FeaturedBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { selectedBook, isModalOpen, openBookDetails, closeBookDetails } = useBookDetails()

  useEffect(() => {
    async function loadBooks() {
      try {
        setLoading(true)
        const featuredBooks = await getFeaturedBooks()
        setBooks(featuredBooks)
      } catch (err) {
        setError("Failed to load books")
        console.error("Error loading books:", err)
      } finally {
        setLoading(false)
      }
    }

    loadBooks()
  }, [])

  const getBadge = (book: Book, index: number) => {
    if (index === 0) return "Bestseller"
    if (index === 1) return "Popular"
    if (book.averageRating && book.averageRating >= 4.5) return "Highly Rated"
    if (book.categories?.some((cat) => cat.toLowerCase().includes("award"))) return "Award Winner"
    return undefined
  }

  if (error) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Featured Books</h2>
            <p className="text-red-600">Failed to load books. Please try again later.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Featured Books</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the latest bestsellers and highly-rated books from around the world
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="space-y-4">
                  <Skeleton className="h-64 w-full rounded-md" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              ))
            : books.map((book, index) => (
                <BookCard
                  key={book.id}
                  book={book}
                  badge={getBadge(book, index)}
                  onClick={() => openBookDetails(book)}
                />
              ))}
        </div>
      </div>
      <BookDetailsModal book={selectedBook} isOpen={isModalOpen} onClose={closeBookDetails} />
    </section>
  )
}
