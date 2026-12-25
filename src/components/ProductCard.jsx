import { memo, useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext.jsx'
import Badge from './Badge.jsx'
import Icon from './Icon.jsx'
import QuantityControl from './QuantityControl.jsx'
import ProductImage from './ProductImage.jsx'
import SizeSelector from './SizeSelector.jsx'
import { formatPrice } from '../utils.js'

function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1)
  const [size, setSize] = useState('')
  const [sizeError, setSizeError] = useState(false)
  const cart = useContext(CartContext)
  const { id, name, category, price, isNew } = product
  const isFavorite = cart?.favorites?.some((item) => item.id === id) ?? false

  const handleAdd = () => {
    if (!size) { setSizeError(true); return }
    onAddToCart(product, quantity, size)
    setSizeError(false)
  }

  return (
    <article className="card">
      <div className="card__media">
        <Link to={`/product/${id}`}><ProductImage product={product} /></Link>
        {isNew && <Badge label="Новинка" colorScheme="pink" />}
        <button type="button" className={isFavorite ? 'favorite-button is-favorite' : 'favorite-button'}
          aria-label={isFavorite ? 'Убрать из избранного' : 'В избранное'} aria-pressed={isFavorite}
          onClick={() => cart?.toggleFavorite(product)}>
          <Icon name="heart" />
        </button>
      </div>
      <div className="card__body">
        <span className="card__category">{category}</span>
        <h3 className="card__title"><Link to={`/product/${id}`}>{name}</Link></h3>
        <p className="card__price">{formatPrice(price)}</p>
        <SizeSelector compact name={name} value={size} error={sizeError}
          onChange={(value) => { setSize(value); setSizeError(false) }} />
        <div className="card__actions">
          <QuantityControl value={quantity} onChange={setQuantity} label={`Количество: ${name}`} />
          <button type="button" className="btn btn--primary" onClick={handleAdd}>В корзину</button>
        </div>
      </div>
    </article>
  )
}

export default memo(ProductCard)

