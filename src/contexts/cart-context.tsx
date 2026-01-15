"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { Book } from "@/lib/books-api"

export interface CartItem {
  id: string
  book: Book
  quantity: number
  price: number
}

export interface CartState {
  items: CartItem[]
  isOpen: boolean
  subtotal: number
  tax: number
  shipping: number
  total: number
  itemCount: number
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { book: Book; quantity?: number } }
  | { type: "REMOVE_ITEM"; payload: { id: string } }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] }

const TAX_RATE = 0.08 // 8% tax
const SHIPPING_THRESHOLD = 50 // Free shipping over $50
const SHIPPING_COST = 5.99

function calculateCartTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * TAX_RATE
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const total = subtotal + tax + shipping
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return { subtotal, tax, shipping, total, itemCount }
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { book, quantity = 1 } = action.payload
      const price =
        book.saleInfo?.retailPrice?.amount || book.saleInfo?.listPrice?.amount || Math.floor(Math.random() * 20) + 10

      const existingItemIndex = state.items.findIndex((item) => item.id === book.id)

      let newItems: CartItem[]
      if (existingItemIndex >= 0) {
        // Update existing item quantity
        newItems = state.items.map((item, index) =>
          index === existingItemIndex ? { ...item, quantity: item.quantity + quantity } : item,
        )
      } else {
        // Add new item
        const newItem: CartItem = {
          id: book.id,
          book,
          quantity,
          price,
        }
        newItems = [...state.items, newItem]
      }

      const totals = calculateCartTotals(newItems)
      return { ...state, items: newItems, ...totals }
    }

    case "REMOVE_ITEM": {
      const newItems = state.items.filter((item) => item.id !== action.payload.id)
      const totals = calculateCartTotals(newItems)
      return { ...state, items: newItems, ...totals }
    }

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload
      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        const newItems = state.items.filter((item) => item.id !== id)
        const totals = calculateCartTotals(newItems)
        return { ...state, items: newItems, ...totals }
      }

      const newItems = state.items.map((item) => (item.id === id ? { ...item, quantity } : item))
      const totals = calculateCartTotals(newItems)
      return { ...state, items: newItems, ...totals }
    }

    case "CLEAR_CART": {
      return {
        ...state,
        items: [],
        subtotal: 0,
        tax: 0,
        shipping: 0,
        total: 0,
        itemCount: 0,
      }
    }

    case "TOGGLE_CART":
      return { ...state, isOpen: !state.isOpen }

    case "OPEN_CART":
      return { ...state, isOpen: true }

    case "CLOSE_CART":
      return { ...state, isOpen: false }

    case "LOAD_CART": {
      const totals = calculateCartTotals(action.payload)
      return { ...state, items: action.payload, ...totals }
    }

    default:
      return state
  }
}

const initialState: CartState = {
  items: [],
  isOpen: false,
  subtotal: 0,
  tax: 0,
  shipping: 0,
  total: 0,
  itemCount: 0,
}

const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
} | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("bookstore-cart")
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart)
        dispatch({ type: "LOAD_CART", payload: cartItems })
      } catch (error) {
        console.error("Error loading cart from localStorage:", error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("bookstore-cart", JSON.stringify(state.items))
  }, [state.items])

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }

  const { state, dispatch } = context

  const addItem = (book: Book, quantity = 1) => {
    dispatch({ type: "ADD_ITEM", payload: { book, quantity } })
  }

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id } })
  }

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  const toggleCart = () => {
    dispatch({ type: "TOGGLE_CART" })
  }

  const openCart = () => {
    dispatch({ type: "OPEN_CART" })
  }

  const closeCart = () => {
    dispatch({ type: "CLOSE_CART" })
  }

  const getItemQuantity = (bookId: string) => {
    const item = state.items.find((item) => item.id === bookId)
    return item?.quantity || 0
  }

  const isInCart = (bookId: string) => {
    return state.items.some((item) => item.id === bookId)
  }

  return {
    ...state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    getItemQuantity,
    isInCart,
  }
}
