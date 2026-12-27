import { useCallback, useMemo } from 'react'
import { useCart } from '../hooks/useCart.js'
import ProductCard from './ProductCard.jsx'
import ProductSkeleton from './ProductSkeleton.jsx'

const SKELETON_COUNT = 8


export default function ProductGrid({ products, onAddToCart, onMessage, loading = false }) {
  const { favorites, toggleFavorite } = useCart()
  const favoriteIds = useMemo(() => new Set(favorites.map((item) => item.id)), [favorites])
  const handleFavorite = useCallback((product) => {
    toggleFavorite(product)
    onMessage(favoriteIds.has(product.id) ? 'Удалено из избранного' : 'Добавлено в избранное')
  }, [toggleFavorite, favoriteIds, onMessage])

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
          isFavorite={favoriteIds.has(product.id)} onToggleFavorite={handleFavorite} />
      ))}
    </div>
  )
}
