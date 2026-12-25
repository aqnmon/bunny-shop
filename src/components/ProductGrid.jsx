import ProductCard from './ProductCard.jsx'
import ProductSkeleton from './ProductSkeleton.jsx'

const SKELETON_COUNT = 8


export default function ProductGrid({ products, onAddToCart, loading = false }) {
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
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}
