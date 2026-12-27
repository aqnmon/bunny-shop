import { useState, useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch.js'
import { useCart } from '../hooks/useCart.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import Badge from '../components/Badge.jsx'
import RatingStars from '../components/RatingStars.jsx'
import Button from '../components/Button.jsx'
import Toast from '../components/Toast.jsx'
import ProductImage from '../components/ProductImage.jsx'
import SizeSelector from '../components/SizeSelector.jsx'
import QuantityControl from '../components/QuantityControl.jsx'
import Icon from '../components/Icon.jsx'
import Tabs from '../components/Tabs.jsx'
import Accordion from '../components/Accordion.jsx'
import { faqItems } from '../data/faq.js'
import { formatPrice } from '../utils.js'


function ProductReviews({ productId }) {
  const { data, loading, error, refetch } = useFetch('/reviews.json')
  if (loading) return <p className="page-text">Загрузка отзывов...</p>
  if (error) return <div><p className="form-error">{error}</p><Button onClick={refetch}>Повторить</Button></div>
  const reviews = (data ?? []).filter((review) => review.productId === productId)
  if (!reviews.length) return <p className="page-text">Отзывов пока нет.</p>
  return (
    <ul className="reviews">
      {reviews.map((review) => (
        <li key={review.id} className="review">
          <div className="review__head">
            <strong>{review.author}</strong>
            <RatingStars score={review.rating} />
            <span className="card__category">{review.date}</span>
          </div>
          <p>{review.text}</p>
        </li>
      ))}
    </ul>
  )
}

const sizeTable = [
  { size: 'XS', chest: '82-86', waist: '66-70' },
  { size: 'S',  chest: '87-91', waist: '71-75' },
  { size: 'M',  chest: '92-96', waist: '76-80' },
  { size: 'L',  chest: '97-101', waist: '81-85' },
  { size: 'XL', chest: '102-106', waist: '86-90' },
]

const tabs = [
  { id: 'details', label: 'Описание' },
  { id: 'sizes', label: 'Размеры' },
  { id: 'reviews', label: 'Отзывы' },
]

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { addToCart, favorites, toggleFavorite } = useCart()
  const { data, loading, error, refetch } = useFetch('/products.json')
  const [toastMessage, setToastMessage] = useState('')
  const [size, setSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [sizeError, setSizeError] = useState(false)
  const [activeTab, setActiveTab] = useState('details')
  const closeToast = useCallback(() => setToastMessage(''), [])

  const product = data?.find((item) => item.id === Number(id))

  usePageTitle(product ? product.name : 'Товар')

  if (loading) {
    return (
      <div className="product">
        <div className="product__image skeleton__block" />
        <div className="product__info">
          <div className="skeleton__line skeleton__block" style={{ width: '30%' }} />
          <div className="skeleton__line skeleton__block" style={{ width: '70%', height: 32 }} />
          <div className="skeleton__line skeleton__block" style={{ width: '50%' }} />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="empty">
        <p>{error}</p>
        <Button onClick={refetch}>Повторить запрос</Button>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="empty">
        <h1 className="page-title">Товар не найден</h1>
        <p>Возможно, он уже снят с продажи.</p>
        <Link to="/catalog" className="btn btn--primary">Вернуться в каталог</Link>
      </div>
    )
  }

  const handleAdd = () => {
    if (!size) { setSizeError(true); return }
    addToCart(product, quantity, size)
    setSizeError(false)
    setToastMessage(`«${product.name}» добавлен в корзину`)
  }

  const handleFavorite = () => {
    const isFavorite = favorites.some((item) => item.id === product.id)
    toggleFavorite(product)
    setToastMessage(isFavorite ? 'Удалено из избранного' : 'Добавлено в избранное')
  }

  return (
    <section className="product-page">
      <nav className="product-breadcrumb" aria-label="Навигация по товару">
        <Link to="/catalog"><Icon name="chevron-left" size={17} /> Каталог</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product">
        <div className="product__image">
          <ProductImage product={product} priority />
          {product.isNew && <Badge label="Новинка" colorScheme="pink" />}
        </div>

        <div className="product__info">
          <div className="product__heading">
            <span className="card__category">{product.category}</span>
            <h1 className="page-title">{product.name}</h1>
            <RatingStars score={product.rating} reviewsCount={product.reviewsCount} />
          </div>
          <p className="product__price">{formatPrice(product.price)}</p>
          <div className="product__tabs">
            <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab}>
              {activeTab === 'details' && <>
                <p className="page-text">{product.description}</p>
                {product.material && product.material !== 'Состав уточняется' &&
                  <p className="page-text"><strong>Материал:</strong> {product.material}</p>}
              </>}

              {activeTab === 'sizes' && <>
                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr><th>Размер</th><th>Грудь, см</th><th>Талия, см</th></tr>
                      </thead>
                      <tbody>
                        {sizeTable.map((row) => (
                          <tr key={row.size}><td>{row.size}</td><td>{row.chest}</td><td>{row.waist}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
              </>}

              {activeTab === 'reviews' && <ProductReviews productId={product.id} />}
            </Tabs>
          </div>
          <div className="product__purchase">
            <SizeSelector value={size} error={sizeError}
              onChange={(value) => { setSize(value); setSizeError(false) }} />
            <div className="product__actions">
              <QuantityControl value={quantity} onChange={setQuantity} />
              <Button onClick={handleAdd}>В корзину</Button>
              <button type="button" className={favorites.some((item) => item.id === product.id) ? 'product__favorite is-favorite' : 'product__favorite'}
                aria-label={favorites.some((item) => item.id === product.id) ? 'Убрать из избранного' : 'В избранное'}
                aria-pressed={favorites.some((item) => item.id === product.id)} onClick={handleFavorite}>
                <Icon name="heart" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="product-extra">
        <h2 className="section-title">Доставка и возврат</h2>
        <Accordion items={faqItems} />
      </div>

      <Toast message={toastMessage} onClose={closeToast} />
    </section>
  )
}

