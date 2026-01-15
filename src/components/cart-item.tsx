"use client"

import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash2 } from "lucide-react"
import type { CartItem } from "@/contexts/cart-context"

interface CartItemProps {
  item: CartItem
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemove: (id: string) => void
  compact?: boolean
}

export function CartItemComponent({ item, onUpdateQuantity, onRemove, compact = false }: CartItemProps) {
  const { book, quantity, price } = item

  const imageUrl =
    book.imageLinks?.thumbnail?.replace("http:", "https:") ||
    `/placeholder.svg?height=120&width=80&query=${encodeURIComponent(book.title + " book cover")}`

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      onRemove(item.id)
    } else {
      onUpdateQuantity(item.id, newQuantity)
    }
  }

  return (
    <div className={`flex gap-4 ${compact ? "py-3" : "py-4"}`}>
      {/* Book Image */}
      <div className={`flex-shrink-0 ${compact ? "w-12 h-16" : "w-16 h-20"}`}>
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={book.title}
          className="w-full h-full object-cover rounded"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = `/placeholder.svg?height=${compact ? 64 : 80}&width=${compact ? 48 : 64}&query=${encodeURIComponent(book.title + " book cover")}`
          }}
        />
      </div>

      {/* Book Details */}
      <div className="flex-1 min-w-0">
        <h3 className={`font-medium text-gray-900 line-clamp-2 ${compact ? "text-sm" : "text-base"}`}>{book.title}</h3>
        <p className={`text-gray-600 ${compact ? "text-xs" : "text-sm"}`}>by {book.authors.join(", ")}</p>

        {!compact && (
          <div className="flex items-center justify-between mt-2">
            {/* Quantity Controls */}
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuantityChange(quantity - 1)}
                className="h-8 w-8 p-0"
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="px-3 py-1 text-sm min-w-[2rem] text-center">{quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleQuantityChange(quantity + 1)}
                className="h-8 w-8 p-0"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>

            {/* Remove Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemove(item.id)}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      {/* Price */}
      <div className="flex flex-col items-end justify-between">
        <span className={`font-semibold text-gray-900 ${compact ? "text-sm" : "text-base"}`}>
          ${(price * quantity).toFixed(2)}
        </span>
        {!compact && <span className="text-xs text-gray-500">${price.toFixed(2)} each</span>}

        {compact && (
          <div className="flex items-center gap-1 mt-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleQuantityChange(quantity - 1)}
              className="h-6 w-6 p-0"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-xs px-1">{quantity}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleQuantityChange(quantity + 1)}
              className="h-6 w-6 p-0"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
