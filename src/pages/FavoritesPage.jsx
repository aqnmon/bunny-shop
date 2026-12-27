import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import ProductGrid from '../components/ProductGrid.jsx'
import Toast from '../components/Toast.jsx'

export default function FavoritesPage() {
  usePageTitle('Избранное')
  const { favorites, addToCart } = useCart()
  const [message, setMessage] = useState('')
  const handleAdd = useCallback((product, quantity = 1, size) => {
    addToCart(product, quantity, size)
    setMessage('Добавлено в корзину')
  }, [addToCart])
  const closeMessage = useCallback(() => setMessage(''), [])

  return (
    <section>
      <h1 className="page-title">Избранное</h1>
      {favorites.length ? <ProductGrid products={favorites} onAddToCart={handleAdd} onMessage={setMessage} /> : (
        <div className="empty">
          <p>Вы пока ничего не сохранили.</p>
          <Link className="btn btn--primary" to="/catalog">Перейти в каталог</Link>
        </div>
      )}
      <Toast message={message} onClose={closeMessage} />
    </section>
  )
}

