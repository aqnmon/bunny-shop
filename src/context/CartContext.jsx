import { createContext, useState, useEffect, useCallback, useMemo } from 'react'
import { getCartItemKey, productSizes } from '../data/productSizes.js'

export const CartContext = createContext(null)

function readItems(key) {
  try {
    const items = JSON.parse(localStorage.getItem(key))
    return Array.isArray(items) ? items : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readItems('bunny_cart'))
  const [favorites, setFavorites] = useState(() => readItems('bunny_favorites'))

  useEffect(() => { localStorage.setItem('bunny_cart', JSON.stringify(cartItems)) }, [cartItems])
  useEffect(() => { localStorage.setItem('bunny_favorites', JSON.stringify(favorites)) }, [favorites])

  const addToCart = useCallback((product, quantity = 1, size) => {
    if (!Number.isInteger(quantity) || quantity < 1) return
    const cartKey = size ? `${product.id}:${size}` : product.id
    setCartItems((prev) => {
      const existing = prev.find((item) => getCartItemKey(item) === cartKey)
      if (existing) return prev.map((item) => getCartItemKey(item) === cartKey ? { ...item, quantity: item.quantity + quantity } : item)
      return [...prev, { ...product, quantity, ...(size ? { size, cartKey } : {}) }]
    })
  }, [])
  const toggleFavorite = useCallback((product) => {
    setFavorites((prev) => prev.some((item) => item.id === product.id)
      ? prev.filter((item) => item.id !== product.id) : [...prev, product])
  }, [])
  const removeFromCart = useCallback((id) => setCartItems((prev) => prev.filter((item) => getCartItemKey(item) !== id)), [])
  const updateQuantity = useCallback((id, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return
    setCartItems((prev) => prev.map((item) => getCartItemKey(item) === id ? { ...item, quantity } : item))
  }, [])
  const updateSize = useCallback((key, size) => {
    if (!productSizes.includes(size)) return
    setCartItems((prev) => {
      const item = prev.find((entry) => getCartItemKey(entry) === key)
      if (!item) return prev
      const cartKey = `${item.id}:${size}`
      if (cartKey === key) return prev
      const existing = prev.find((entry) => getCartItemKey(entry) === cartKey)
      if (existing) return prev.filter((entry) => getCartItemKey(entry) !== key)
        .map((entry) => getCartItemKey(entry) === cartKey ? { ...entry, quantity: entry.quantity + item.quantity } : entry)
      return prev.map((entry) => getCartItemKey(entry) === key ? { ...entry, size, cartKey } : entry)
    })
  }, [])
  const clearCart = useCallback(() => setCartItems([]), [])
  const totalCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems])
  const totalPrice = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0), [cartItems])
  const value = useMemo(() => ({
    cartItems, favorites, toggleFavorite, addToCart, removeFromCart, updateQuantity, updateSize, clearCart, totalCount, totalPrice,
  }), [cartItems, favorites, toggleFavorite, addToCart, removeFromCart, updateQuantity, updateSize, clearCart, totalCount, totalPrice])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

