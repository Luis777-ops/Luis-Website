import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { CartItem } from './types'
import { getProduct } from './data/products'

const STORAGE_KEY = 'luis-website-cart'

type CartContextValue = {
  items: CartItem[]
  add: (productId: string, size: string, quantity?: number) => void
  setQuantity: (productId: string, size: string, quantity: number) => void
  remove: (productId: string, size: string) => void
  clear: () => void
  count: number
  total: number
}

const CartContext = createContext<CartContextValue | null>(null)

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartItem[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo<CartContextValue>(() => {
    const add: CartContextValue['add'] = (productId, size, quantity = 1) => {
      setItems((current) => {
        const match = current.find(
          (item) => item.productId === productId && item.size === size,
        )
        if (match) {
          return current.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        }
        return [...current, { productId, size, quantity }]
      })
    }

    const setQuantity: CartContextValue['setQuantity'] = (productId, size, quantity) => {
      setItems((current) =>
        current
          .map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity }
              : item,
          )
          .filter((item) => item.quantity > 0),
      )
    }

    const remove: CartContextValue['remove'] = (productId, size) => {
      setItems((current) =>
        current.filter((item) => !(item.productId === productId && item.size === size)),
      )
    }

    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const total = items.reduce((sum, item) => {
      const product = getProduct(item.productId)
      return sum + (product ? product.price * item.quantity : 0)
    }, 0)

    return {
      items,
      add,
      setQuantity,
      remove,
      clear: () => setItems([]),
      count,
      total,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside CartProvider')
  }
  return context
}
