"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Calendar,
  BookOpen,
  Users,
  Tag,
  ExternalLink,
  Minus,
  Plus,
} from "lucide-react"
import type { Book } from "@/lib/books-api"
import { useCart } from "@/contexts/cart-context"

interface BookDetailsModalProps {
  book: Book | null
  isOpen: boolean
  onClose: () => void
}

export function BookDetailsModal({ book, isOpen, onClose }: BookDetailsModalProps) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  const { addItem, isInCart, getItemQuantity } = useCart()

  useEffect(() => {
    if (isOpen) {
      setQuantity(1)
      setActiveImageIndex(0)
    }
  }, [isOpen, book])

  if (!book) return null

  // Move cart-related logic here, after the null check
  const inCart = isInCart(book.id)
  const cartQuantity = getItemQuantity(book.id)

  const price =
    book.saleInfo?.retailPrice?.amount || book.saleInfo?.listPrice?.amount || Math.floor(Math.random() * 20) + 10
  const originalPrice =
    book.saleInfo?.listPrice?.amount && book.saleInfo?.retailPrice?.amount ? book.saleInfo.listPrice.amount : undefined
  const rating = book.averageRating || 4 + Math.random()
  const reviews = book.ratingsCount || Math.floor(Math.random() * 1000) + 100
  const discount =
    originalPrice && originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  const imageUrl =
    book.imageLinks?.thumbnail?.replace("http:", "https:") ||
    `/placeholder.svg?height=400&width=300&query=${encodeURIComponent(book.title + " book cover")}`

  const handleAddToCart = () => {
    addItem(book, quantity)
    setQuantity(1) // Reset quantity after adding
  }

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    console.log(`${isWishlisted ? "Removed from" : "Added to"} wishlist: ${book.title}`)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: book.title,
          text: `Check out "${book.title}" by ${book.authors.join(", ")}`,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6">
            <DialogHeader className="sr-only">
              <DialogTitle>{book.title}</DialogTitle>
            </DialogHeader>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column - Image */}
              <div className="space-y-4">
                <div className="relative group">
                  <img
                    src={imageUrl || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `/placeholder.svg?height=400&width=300&query=${encodeURIComponent(book.title + " book cover")}`
                    }}
                  />
                  {discount > 0 && (
                    <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-600">{discount}% OFF</Badge>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 justify-center">
                  <Button variant="outline" size="sm" onClick={handleWishlist}>
                    <Heart className={`h-4 w-4 mr-2 ${isWishlisted ? "fill-current text-red-500" : ""}`} />
                    {isWishlisted ? "Wishlisted" : "Wishlist"}
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleShare}>
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Right Column - Details */}
              <div className="space-y-6">
                {/* Title and Author */}
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{book.title}</h1>
                  <p className="text-lg text-gray-600 mb-4">by {book.authors.join(", ")}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {rating.toFixed(1)} ({reviews.toLocaleString()} reviews)
                    </span>
                  </div>

                  {/* Categories */}
                  {book.categories && book.categories.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {book.categories.slice(0, 3).map((category, index) => (
                        <Badge key={index} variant="secondary">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Price and Purchase */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-gray-900">${price.toFixed(2)}</span>
                    {originalPrice && originalPrice > price && (
                      <span className="text-lg text-gray-500 line-through">${originalPrice.toFixed(2)}</span>
                    )}
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">Quantity:</span>
                    <div className="flex items-center border rounded-md">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                      <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {inCart && (
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <p className="text-sm text-amber-800">
                        📚 Already in cart ({cartQuantity} {cartQuantity === 1 ? "copy" : "copies"})
                      </p>
                    </div>
                  )}

                  {/* Add to Cart Button */}
                  <Button onClick={handleAddToCart} className="w-full bg-amber-600 hover:bg-amber-700" size="lg">
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    {inCart
                      ? `Add ${quantity} More - $${(price * quantity).toFixed(2)}`
                      : `Add to Cart - $${(price * quantity).toFixed(2)}`}
                  </Button>
                </div>

                {/* Book Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">Book Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {book.publishedDate && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>Published: {new Date(book.publishedDate).getFullYear()}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-gray-400" />
                      <span>Format: Paperback</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span>Author: {book.authors[0]}</span>
                    </div>
                    {book.categories && book.categories[0] && (
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-gray-400" />
                        <span>Genre: {book.categories[0]}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            {/* Tabs Section */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <div className="prose max-w-none">
                  <h3 className="text-lg font-semibold mb-4">About this book</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {book.description || "No description available for this book."}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="details" className="mt-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Product Details</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">Title:</span>
                        <span className="text-gray-600">{book.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Author(s):</span>
                        <span className="text-gray-600">{book.authors.join(", ")}</span>
                      </div>
                      {book.publishedDate && (
                        <div className="flex justify-between">
                          <span className="font-medium">Publication Date:</span>
                          <span className="text-gray-600">{new Date(book.publishedDate).toLocaleDateString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="font-medium">Format:</span>
                        <span className="text-gray-600">Paperback</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">Language:</span>
                        <span className="text-gray-600">English</span>
                      </div>
                      {book.categories && (
                        <div className="flex justify-between">
                          <span className="font-medium">Categories:</span>
                          <span className="text-gray-600">{book.categories.slice(0, 2).join(", ")}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="font-medium">Average Rating:</span>
                        <span className="text-gray-600">{rating.toFixed(1)}/5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Total Reviews:</span>
                        <span className="text-gray-600">{reviews.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Customer Reviews</h3>
                    <Button variant="outline" size="sm">
                      Write a Review
                    </Button>
                  </div>

                  {/* Rating Summary */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-3xl font-bold">{rating.toFixed(1)}</div>
                      <div>
                        <div className="flex items-center mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                        <div className="text-sm text-gray-600">{reviews.toLocaleString()} reviews</div>
                      </div>
                    </div>

                    {/* Rating Breakdown */}
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((stars) => {
                        const percentage = Math.max(10, Math.random() * 80)
                        return (
                          <div key={stars} className="flex items-center gap-2 text-sm">
                            <span className="w-8">{stars}★</span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${percentage}%` }} />
                            </div>
                            <span className="w-12 text-gray-600">{percentage.toFixed(0)}%</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Sample Reviews */}
                  <div className="space-y-4">
                    {[
                      {
                        name: "Sarah Johnson",
                        rating: 5,
                        date: "2 days ago",
                        review:
                          "Absolutely loved this book! The characters were well-developed and the plot kept me engaged throughout.",
                      },
                      {
                        name: "Mike Chen",
                        rating: 4,
                        date: "1 week ago",
                        review:
                          "Great read with some interesting twists. Would recommend to anyone who enjoys this genre.",
                      },
                      {
                        name: "Emma Davis",
                        rating: 5,
                        date: "2 weeks ago",
                        review: "One of the best books I've read this year. Couldn't put it down!",
                      },
                    ].map((review, index) => (
                      <div key={index} className="border-b pb-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{review.name}</span>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-3 w-3 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <p className="text-gray-700">{review.review}</p>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View All Reviews
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
