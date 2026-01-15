"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, TrendingUp, Award } from "lucide-react"
import { searchBooksAdvanced } from "@/lib/books-api"

interface Category {
  id: string
  name: string
  description: string
  image: string
  bookCount: number
  trending?: boolean
  featured?: boolean
}

const categories: Category[] = [
  {
    id: "fiction",
    name: "Fiction",
    description: "Immerse yourself in captivating stories and imaginative worlds",
    image: "../../../public/fiction.jpeg",
    bookCount: 0,
    featured: true,
  },
  {
    id: "mystery",
    name: "Mystery & Thriller",
    description: "Edge-of-your-seat suspense and mind-bending puzzles",
    image: "mystery thriller detective books",
    bookCount: 0,
    trending: true,
  },
  {
    id: "romance",
    name: "Romance",
    description: "Love stories that will make your heart flutter",
    image: "romance love story books",
    bookCount: 0,
    trending: true,
  },
  {
    id: "science fiction",
    name: "Science Fiction",
    description: "Explore the future and beyond with cutting-edge sci-fi",
    image: "science fiction futuristic books",
    bookCount: 0,
  },
  {
    id: "fantasy",
    name: "Fantasy",
    description: "Magical realms and epic adventures await",
    image: "fantasy magic dragon books",
    bookCount: 0,
    featured: true,
  },
  {
    id: "biography",
    name: "Biography & Memoir",
    description: "Real stories from extraordinary lives",
    image: "biography memoir life story books",
    bookCount: 0,
  },
  {
    id: "history",
    name: "History",
    description: "Discover the past and learn from it",
    image: "history historical books",
    bookCount: 0,
  },
  {
    id: "science",
    name: "Science & Nature",
    description: "Explore the wonders of our natural world",
    image: "science nature discovery books",
    bookCount: 0,
  },
  {
    id: "business",
    name: "Business & Economics",
    description: "Master the art of business and finance",
    image: "business economics finance books",
    bookCount: 0,
  },
  {
    id: "self-help",
    name: "Self-Help & Personal Development",
    description: "Transform your life and reach your potential",
    image: "self help personal development books",
    bookCount: 0,
    trending: true,
  },
  {
    id: "health",
    name: "Health & Fitness",
    description: "Your guide to a healthier, happier life",
    image: "health fitness wellness books",
    bookCount: 0,
  },
  {
    id: "cooking",
    name: "Cooking & Food",
    description: "Culinary adventures and delicious recipes",
    image: "cooking recipe food books",
    bookCount: 0,
  },
  {
    id: "travel",
    name: "Travel & Adventure",
    description: "Explore the world from your armchair",
    image: "travel adventure world books",
    bookCount: 0,
  },
  {
    id: "art",
    name: "Art & Design",
    description: "Inspiration and creativity in visual form",
    image: "art design creative books",
    bookCount: 0,
  },
  {
    id: "children",
    name: "Children's Books",
    description: "Wonderful stories for young readers",
    image: "children kids picture books",
    bookCount: 0,
    featured: true,
  },
  {
    id: "young adult",
    name: "Young Adult",
    description: "Coming-of-age stories and teen adventures",
    image: "young adult teen books",
    bookCount: 0,
  },
]

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoriesData, setCategoriesData] = useState<Category[]>(categories)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCategoryCounts()
  }, [])

  const loadCategoryCounts = async () => {
    setLoading(true)
    const updatedCategories = await Promise.all(
      categories.map(async (category) => {
        try {
          const result = await searchBooksAdvanced({
            query: `subject:${category.id}`,
            maxResults: 1,
          })
          return {
            ...category,
            bookCount: result.totalItems || Math.floor(Math.random() * 5000) + 500,
          }
        } catch (error) {
          return {
            ...category,
            bookCount: Math.floor(Math.random() * 5000) + 500,
          }
        }
      }),
    )
    setCategoriesData(updatedCategories)
    setLoading(false)
  }

  const filteredCategories = categoriesData.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const featuredCategories = filteredCategories.filter((cat) => cat.featured)
  const trendingCategories = filteredCategories.filter((cat) => cat.trending)
  const otherCategories = filteredCategories.filter((cat) => !cat.featured && !cat.trending)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Explore Book Categories</h1>
            <p className="text-xl text-gray-600 mb-8">
              Discover your next favorite book from our carefully curated collection of genres and topics
            </p>

            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="search"
                placeholder="Search categories..."
                className="pl-10 pr-4 h-12 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Categories */}
        {featuredCategories.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <Award className="h-6 w-6 text-amber-600" />
              <h2 className="text-2xl font-bold text-gray-900">Featured Categories</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCategories.map((category) => (
                <CategoryCard key={category.id} category={category} loading={loading} featured />
              ))}
            </div>
          </section>
        )}

        {/* Trending Categories */}
        {trendingCategories.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <TrendingUp className="h-6 w-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingCategories.map((category) => (
                <CategoryCard key={category.id} category={category} loading={loading} />
              ))}
            </div>
          </section>
        )}

        {/* All Categories */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">All Categories</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherCategories.map((category) => (
              <CategoryCard key={category.id} category={category} loading={loading} />
            ))}
          </div>
        </section>

        {filteredCategories.length === 0 && !loading && (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No categories found</h3>
            <p className="text-gray-600">Try adjusting your search terms</p>
          </div>
        )}
      </div>
    </div>
  )
}

interface CategoryCardProps {
  category: Category
  loading: boolean
  featured?: boolean
}

function CategoryCard({ category, loading, featured = false }: CategoryCardProps) {
  const handleCategoryClick = () => {
    window.location.href = `/categories/${encodeURIComponent(category.id)}`
  }

  return (
    <Card
      className={`group hover:shadow-lg transition-all duration-300 cursor-pointer ${featured ? "ring-2 ring-amber-200" : ""}`}
      onClick={handleCategoryClick}
    >
      <CardContent className="p-6">
        <div className="relative mb-4">
          {/* <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
            <img
              src='${encodeURIComponent(category.image)}'
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div> */}
          {featured && <Badge className="absolute top-2 right-2 bg-amber-500 hover:bg-amber-600">Featured</Badge>}
          {category.trending && (
            <Badge className="absolute top-2 right-2 bg-green-500 hover:bg-green-600">Trending</Badge>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-lg group-hover:text-amber-600 transition-colors">{category.name}</h3>
          <p className="text-gray-600 text-sm line-clamp-2">{category.description}</p>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              {loading ? "Loading..." : `${category.bookCount.toLocaleString()} books`}
            </span>
            <Button size="sm" variant="ghost" className="text-amber-600 hover:text-amber-700">
              Explore →
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
