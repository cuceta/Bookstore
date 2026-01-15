export interface Book {
  id: string
  title: string
  authors: string[]
  description?: string
  imageLinks?: {
    thumbnail?: string
    smallThumbnail?: string
  }
  averageRating?: number
  ratingsCount?: number
  publishedDate?: string
  categories?: string[]
  saleInfo?: {
    listPrice?: {
      amount: number
      currencyCode: string
    }
    retailPrice?: {
      amount: number
      currencyCode: string
    }
  }
}

export interface GoogleBooksResponse {
  items: {
    id: string
    volumeInfo: Book
    saleInfo: Book["saleInfo"]
  }[]
  totalItems: number
}

export interface SearchFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  publishedAfter?: string
  publishedBefore?: string
}

export interface SearchOptions {
  query: string
  filters?: SearchFilters
  sortBy?: "relevance" | "newest" | "oldest"
  startIndex?: number
  maxResults?: number
}

export async function searchBooksAdvanced(options: SearchOptions): Promise<{ books: Book[]; totalItems: number }> {
  try {
    let searchQuery = options.query

    // Add category filter to query
    if (options.filters?.category && options.filters.category !== "all") {
      searchQuery += `+subject:${options.filters.category}`
    }

    // Build URL parameters
    const params = new URLSearchParams({
      q: searchQuery,
      maxResults: (options.maxResults || 20).toString(),
      startIndex: (options.startIndex || 0).toString(),
    })

    // Add sorting
    if (options.sortBy === "newest") {
      params.append("orderBy", "newest")
    } else if (options.sortBy === "oldest") {
      params.append("orderBy", "newest") // Google Books doesn't have oldest, we'll reverse client-side
    } else {
      params.append("orderBy", "relevance")
    }

    const response = await fetch(`https://www.googleapis.com/books/v1/volumes?${params}`)

    if (!response.ok) {
      throw new Error("Failed to fetch books")
    }

    const data: GoogleBooksResponse = await response.json()

    let books: Book[] =
      data.items?.map((item) => ({
        id: item.id,
        title: item.volumeInfo.title || "Unknown Title",
        authors: item.volumeInfo.authors || ["Unknown Author"],
        description: item.volumeInfo.description,
        imageLinks: item.volumeInfo.imageLinks,
        averageRating: item.volumeInfo.averageRating,
        ratingsCount: item.volumeInfo.ratingsCount,
        publishedDate: item.volumeInfo.publishedDate,
        categories: item.volumeInfo.categories,
        saleInfo: item.saleInfo,
      })) || []

    // Apply client-side filters
    if (options.filters) {
      books = books.filter((book) => {
        // Rating filter
        if (options.filters!.minRating && book.averageRating && book.averageRating < options.filters!.minRating) {
          return false
        }

        // Price filters
        const price = book.saleInfo?.retailPrice?.amount || book.saleInfo?.listPrice?.amount
        if (options.filters!.minPrice && price && price < options.filters!.minPrice) {
          return false
        }
        if (options.filters!.maxPrice && price && price > options.filters!.maxPrice) {
          return false
        }

        // Date filters
        if (options.filters!.publishedAfter && book.publishedDate) {
          const bookYear = new Date(book.publishedDate).getFullYear()
          const filterYear = new Date(options.filters!.publishedAfter).getFullYear()
          if (bookYear < filterYear) return false
        }
        if (options.filters!.publishedBefore && book.publishedDate) {
          const bookYear = new Date(book.publishedDate).getFullYear()
          const filterYear = new Date(options.filters!.publishedBefore).getFullYear()
          if (bookYear > filterYear) return false
        }

        return true
      })
    }

    // Handle oldest sorting (reverse newest)
    if (options.sortBy === "oldest") {
      books = books.reverse()
    }

    return {
      books,
      totalItems: data.totalItems || 0,
    }
  } catch (error) {
    console.error("Error fetching books:", error)
    return { books: [], totalItems: 0 }
  }
}

// Keep existing functions for backward compatibility
export async function searchBooks(query: string, maxResults = 40): Promise<Book[]> {
  const result = await searchBooksAdvanced({ query, maxResults })
  return result.books
}

export async function getFeaturedBooks(): Promise<Book[]> {
  const queries = ["bestseller fiction 2024", "popular non-fiction", "award winning books", "new releases"]
  const allBooks: Book[] = []

  for (const query of queries) {
    const result = await searchBooksAdvanced({ query, maxResults: 10 })
    allBooks.push(...result.books)
  }

  const uniqueBooks = allBooks.filter((book, index, self) => index === self.findIndex((b) => b.id === book.id))
  return uniqueBooks.slice(0, 8)
}

export async function getBooksByCategory(category: string): Promise<Book[]> {
  const result = await searchBooksAdvanced({ query: `subject:${category}`, maxResults: 20 })
  return result.books
}
