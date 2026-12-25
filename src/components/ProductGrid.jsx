import { useMemo } from 'react'
import { useCart } from '../hooks/useCart.js'
import ProductCard from './ProductCard.jsx'
import ProductSkeleton from './ProductSkeleton.jsx'

const SKELETON_COUNT = 8


export default function ProductGrid({ products, onAddToCart, loading = false }) {
  const { favorites, toggleFavorite } = useCart()
  const favoriteIds = useMemo(() => new Set(favorites.map((item) => item.id)), [favorites])

  if (loading) {
    return (
      <div className="grid">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => <ProductSkeleton key={index} />)}
      </div>
    )
  }
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart}
          isFavorite={favoriteIds.has(product.id)} onToggleFavorite={toggleFavorite} />
      ))}
    </div>
  )
}
