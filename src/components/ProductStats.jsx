import { useMemo } from 'react'
import { formatPrice } from '../utils.js'


export default function ProductStats({ products }) {
  const stats = useMemo(() => {
    if (products.length === 0) return { count: 0, avgPrice: 0, avgRating: 0 }
    const sumPrice = products.reduce((sum, product) => sum + product.price, 0)
    const ratedProducts = products.filter((product) => Number.isFinite(product.rating))
    const sumRating = ratedProducts.reduce((sum, product) => sum + product.rating, 0)
    return {
      count: products.length,
      avgPrice: Math.round(sumPrice / products.length),
      avgRating: ratedProducts.length ? (sumRating / ratedProducts.length).toFixed(1) : null,
    }
  }, [products])

  return (
    <div className="stats">
      <span>Найдено: {stats.count}</span>
      {stats.count > 0 && <span>Средняя цена: {formatPrice(stats.avgPrice)}</span>}
      {stats.avgRating !== null && <span>Средний рейтинг: {stats.avgRating}</span>}
    </div>
  )
}
