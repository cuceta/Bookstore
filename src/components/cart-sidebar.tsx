"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, ArrowRight } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { CartItemComponent } from "./cart-item"

export function CartSidebar() {
  const { items, isOpen, closeCart, subtotal, tax, shipping, total, itemCount, updateQuantity, removeItem, clearCart } =
    useCart()

  const handleCheckout = () => {
    // Navigate to checkout page
    window.location.href = "/checkout"
  }

  const handleViewCart = () => {
    window.location.href = "/cart"
    closeCart()
  }

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader className="space-y-2.5 pr-6">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Shopping Cart
            {itemCount > 0 && <Badge variant="secondary">{itemCount}</Badge>}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <ShoppingCart className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some books to get started!</p>
            <Button onClick={closeCart} className="bg-amber-600 hover:bg-amber-700">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            {/* Cart Items */}
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {items.map((item) => (
                  <div key={item.id}>
                    <CartItemComponent
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeItem}
                      compact={true}
                    />
                    <Separator className="mt-4" />
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Cart Summary */}
            <div className="border-t pt-4 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {shipping === 0 && subtotal > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm text-green-800">🎉 You qualify for free shipping!</p>
                </div>
              )}

              <div className="space-y-2">
                <Button onClick={handleCheckout} className="w-full bg-amber-600 hover:bg-amber-700" size="lg">
                  Checkout
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button onClick={handleViewCart} variant="outline" className="w-full bg-transparent">
                  View Full Cart
                </Button>
              </div>

              <div className="flex justify-center">
                <Button onClick={clearCart} variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                  Clear Cart
                </Button>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
