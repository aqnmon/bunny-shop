import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart нужно использовать внутри CartProvider')
  return context
}
