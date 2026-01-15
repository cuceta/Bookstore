"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { BookCard } from "@/components/book-card"
import { SearchFilters } from "@/components/search-filters"
import { Pagination } from "@/components/pagination"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Filter, Grid, List, ArrowLeft, BookOpen, TrendingUp } from "lucide-react"
import { type Book, type SearchFilters as SearchFiltersType, searchBooksAdvanced } from "@/lib/books-api"
import { BookDetailsModal } from "@/components/book-details-modal"
import { useBookDetails } from "@/hooks/use-book-details"

const categoryInfo: Record<string, { name: string; description: string; color: string }> = {
  fiction: {
    name: "Fiction",
    description: "Immerse yourself in captivating stories and imaginative worlds from acclaimed authors",
    color: "bg-blue-500",
  },
  mystery: {
    name: "Mystery & Thriller",
    description: "Edge-of-your-seat suspense and mind-bending puzzles that will keep you guessing",
    color: "bg-purple-500",
  },
  romance: {
    name: "Romance",
    description: "Love stories that will make your heart flutter and believe in happily ever after",
    color: "bg-pink-500",
  },
  "science fiction": {
    name: "Science Fiction",
    description: "Explore the future and beyond with cutting-edge sci-fi adventures",
    color: "bg-green-500",
  },
  fantasy: {
    name: "Fantasy",
    description: "Magical realms and epic adventures in worlds beyond imagination",
    color: "bg-indigo-500",
  },
  biography: {
    name: "Biography & Memoir",
    description: "Real stories from extraordinary lives that inspire and educate",
    color: "bg-yellow-500",
  },
  history: {
    name: "History",
    description: "Discover the past and learn from the events that shaped our world",
    color: "bg-red-500",
  },
  science: {
    name: "Science & Nature",
    description: "Explore the wonders of our natural world and scientific discoveries",
    color: "bg-teal-500",
  },
  business: {
    name: "Business & Economics",
    description: "Master the art of business, finance, and economic understanding",
    color: "bg-gray-500",
  },
  "self-help": {
    name: "Self-Help & Personal Development",
    description: "Transform your life and reach your full potential with expert guidance",
    color: "bg-orange-500",
  },
  health: {
    name: "Health & Fitness",
    description: "Your comprehensive guide to a healthier, happier lifestyle",
    color: "bg-emerald-500",
  },
  cooking: {
    name: "Cooking & Food",
    description: "Culinary adventures and delicious recipes from around the world",
    color: "bg-amber-500",
  },
  travel: {
    name: "Travel & Adventure",
    description: "Explore the world and discover new cultures from your armchair",
    color: "bg-cyan-500",
  },
  art: {
    name: "Art & Design",
    description: "Inspiration and creativity in visual form from master artists",
    color: "bg-violet-500",
  },
  children: {
    name: "Children's Books",
    description: "Wonderful stories and educational content for young readers",
    color: "bg-lime-500",
  },
  "young adult": {
    name: "Young Adult",
    description: "Coming-of-age stories and adventures perfect for teen readers",
    color: "bg-rose-500",
  },
}

export default function CategoryPage() {
  const params = useParams()
  const categoryId = decodeURIComponent(params.category as string)

  const [books, setBooks] = useState<Book[]>([])
  const [totalItems, setTotalItems] = useState(0)
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState<"relevance" | "newest" | "oldest">("relevance")
  const [filters, setFilters] = useState<SearchFiltersType>({})
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const { selectedBook, isModalOpen, openBookDetails, closeBookDetails } = useBookDetails()

  const booksPerPage = 20
  const totalPages = Math.ceil(totalItems / booksPerPage)
  const category = categoryInfo[categoryId] || {
    name: categoryId.charAt(0).toUpperCase() + categoryId.slice(1),
    description: `Discover amazing books in the ${categoryId} category`,
    color: "bg-gray-500",
  }

  useEffect(() => {
    if (categoryId) {
      searchBooks()
    }
  }, [categoryId, currentPage, sortBy, filters])

  const searchBooks = async () => {
    setLoading(true)
    try {
      const result = await searchBooksAdvanced({
        query: `subject:${categoryId}`,
        filters,
        sortBy,
        startIndex: (currentPage - 1) * booksPerPage,
        maxResults: booksPerPage,
      })
      setBooks(result.books)
      setTotalItems(result.totalItems)
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFiltersChange = (newFilters: SearchFiltersType) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setFilters({})
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleBackToCategories = () => {
    window.location.href = "/categories"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className={`${category.color} text-white py-16`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            {/* Breadcrumbs */}
            <Breadcrumb className="mb-6">
              <BreadcrumbList className="text-white/80">
                <BreadcrumbItem>
                  <BreadcrumbLink href="/" className="hover:text-white">
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/60" />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/categories" className="hover:text-white">
                    Categories
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-white/60" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-white">{category.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <Button onClick={handleBackToCategories} variant="ghost" className="text-white hover:bg-white/10 mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Categories
            </Button>

            <div className="flex items-start gap-6">
              <div className="flex-1">
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">{category.name}</h1>
                <p className="text-xl text-white/90 mb-6 max-w-2xl">{category.description}</p>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    <span className="text-lg">
                      {loading ? "Loading..." : `${totalItems.toLocaleString()} books available`}
                    </span>
                  </div>
                  {totalItems > 1000 && (
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Popular Category
                    </Badge>
                  )}
                </div>
              </div>

              {/* <div className="hidden lg:block">
                <img
                  src={`/placeholder.svg?height=200&width=300&query=${encodeURIComponent(category.name + " books collection")}`}
                  alt={category.name}
                  className="rounded-lg shadow-lg opacity-90"
                />
              </div> */}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-64 ${showFilters ? "block" : "hidden lg:block"}`}>
            <SearchFilters filters={filters} onFiltersChange={handleFiltersChange} onClearFilters={clearFilters} />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <Select value={sortBy} onValueChange={(value: "relevance" | "newest" | "oldest") => setSortBy(value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results */}
            {loading ? (
              <div
                className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}
              >
                {Array.from({ length: booksPerPage }).map((_, index) => (
                  <div key={index} className="space-y-4">
                    <Skeleton className="h-64 w-full rounded-md" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                ))}
              </div>
            ) : books.length === 0 ? (
              <div className="text-center py-16">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No books found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or check back later</p>
                <Button onClick={clearFilters} variant="outline">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div
                  className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}
                >
                  {books.map((book) => (
                    <BookCard key={book.id} book={book} onClick={() => openBookDetails(book)} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12">
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <BookDetailsModal book={selectedBook} isOpen={isModalOpen} onClose={closeBookDetails} />
    </div>
  )
}
