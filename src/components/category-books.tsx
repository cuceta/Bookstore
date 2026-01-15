"use client"

import { useState, useEffect } from "react"
import { BookCard } from "./book-card"
import { type Book, getBooksByCategory } from "@/lib/books-api"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { BookDetailsModal } from "./book-details-modal"
import { useBookDetails } from "@/hooks/use-book-details"

interface CategoryBooksProps {
  category: string
  title: string
}

export function CategoryBooks({ category, title }: CategoryBooksProps) {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [showAll, setShowAll] = useState(false)

  const { selectedBook, isModalOpen, openBookDetails, closeBookDetails } = useBookDetails()

  useEffect(() => {
    async function loadBooks() {
      try {
        setLoading(true)
        const categoryBooks = await getBooksByCategory(category)
        setBooks(categoryBooks)
      } catch (error) {
        console.error(`Error loading ${category} books:`, error)
      } finally {
        setLoading(false)
      }
    }

    loadBooks()
  }, [category])

  const displayBooks = showAll ? books : books.slice(0, 4)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          {books.length > 4 && (
            <Button variant="outline" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show Less" : `View All ${books.length} Books`}
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="space-y-4">
                  <Skeleton className="h-64 w-full rounded-md" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              ))
            : displayBooks.map((book) => <BookCard key={book.id} book={book} onClick={() => openBookDetails(book)} />)}
        </div>
      </div>
      <BookDetailsModal book={selectedBook} isOpen={isModalOpen} onClose={closeBookDetails} />
    </section>
  )
}
