"use client"

import { useState, useCallback } from "react"
import type { Book } from "@/lib/books-api"

export function useBookDetails() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openBookDetails = useCallback((book: Book) => {
    setSelectedBook(book)
    setIsModalOpen(true)
  }, [])

  const closeBookDetails = useCallback(() => {
    setIsModalOpen(false)
    // Delay clearing the book to allow for modal close animation
    setTimeout(() => setSelectedBook(null), 300)
  }, [])

  return {
    selectedBook,
    isModalOpen,
    openBookDetails,
    closeBookDetails,
  }
}
