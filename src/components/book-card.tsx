"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"
import type { Book } from "@/lib/books-api"
import { useCart } from "@/contexts/cart-context"

interface BookCardProps {
  book: Book
  badge?: string
  onClick?: () => void
}

export function BookCard({ book, badge, onClick }: BookCardProps) {
  const price =
    book.saleInfo?.retailPrice?.amount || book.saleInfo?.listPrice?.amount || Math.floor(Math.random() * 20) + 10
  const originalPrice =
    book.saleInfo?.listPrice?.amount && book.saleInfo?.retailPrice?.amount ? book.saleInfo.listPrice.amount : undefined
  const rating = book.averageRating || 4 + Math.random()
  const reviews = book.ratingsCount || Math.floor(Math.random() * 1000) + 100
  const imageUrl =
    book.imageLinks?.thumbnail?.replace("http:", "https:") ||
    `/placeholder.svg?height=300&width=200&query=${encodeURIComponent(book.title + " book cover")}`

  const { addItem, isInCart, getItemQuantity } = useCart()
  const inCart = isInCart(book.id)
  const cartQuantity = getItemQuantity(book.id)

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300 cursor-pointer" onClick={onClick}>
      <CardContent className="p-4">
        <div className="relative mb-4">
          <img
            src={imageUrl || "/placeholder.svg"}
            alt={book.title}
            className="w-full h-64 object-cover rounded-md group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = `/placeholder.svg?height=300&width=200&query=${encodeURIComponent(book.title + " book cover")}`
            }}
          />
          {badge && <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">{badge}</Badge>}
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-amber-600 transition-colors">
            {book.title}
          </h3>
          <p className="text-gray-600 text-sm">by {book.authors.join(", ")}</p>

          <div className="flex items-center space-x-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">({reviews})</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold text-gray-900">${price.toFixed(2)}</span>
              {originalPrice && originalPrice > price && (
                <span className="text-sm text-gray-500 line-through">${originalPrice.toFixed(2)}</span>
              )}
            </div>
            <Button
              size="sm"
              className="bg-amber-600 hover:bg-amber-700"
              onClick={(e) => {
                e.stopPropagation()
                addItem(book, 1)
              }}
            >
              <ShoppingCart className="h-4 w-4 mr-1" />
              {inCart ? `In Cart (${cartQuantity})` : "Add"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
