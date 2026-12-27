import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch.js'
import { useCart } from '../hooks/useCart.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import ProductGrid from '../components/ProductGrid.jsx'
import Toast from '../components/Toast.jsx'

const categories = [
  { name: 'Футболки', image: '/images/bunny-5.jpeg' },
  { name: 'Джинсы', image: '/images/bunny-9.jpeg' },
  { name: 'Платья', image: '/images/bunny-11.jpeg' },
  { name: 'Юбки', image: '/images/bunny-13.jpeg' },
]

export default function HomePage() {
  usePageTitle('Женская одежда')
  const { data, loading, error, refetch } = useFetch('/products.json')
  const { addToCart } = useCart()
  const [message, setMessage] = useState('')
  const handleAdd = useCallback((product, quantity = 1, size) => {
    addToCart(product, quantity, size)
    setMessage('Добавлено в корзину')
  }, [addToCart])
  const closeMessage = useCallback(() => setMessage(''), [])

  return (
    <>
      <section className="home-feature" aria-labelledby="home-feature-title">
        <div className="home-feature__photo">
          <img src="/images/hero.jpeg" alt="Модель в белом образе из коллекции BUNNY" fetchPriority="high" />
          <span className="home-feature__photo-caption">BUNNY · LOOK 01</span>
        </div>
        <div className="home-feature__content">
          <p className="home-feature__eyebrow"><span aria-hidden="true" /> Женская коллекция</p>
          <h1 id="home-feature-title">Городской<br />гардероб</h1>
          <p className="home-feature__description">Платья, джинсы и базовые вещи для образов на каждый день.</p>
          <Link className="home-feature__link" to="/catalog">Смотреть каталог <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="fashion-section" aria-labelledby="categories-title">
        <div className="fashion-heading">
          <h2 id="categories-title">Категории</h2>
          <Link to="/catalog">Весь каталог ↗</Link>
        </div>
        <div className="fashion-categories">
          {categories.map(({ name, image }) => (
            <Link className="fashion-category" key={name} to={'/catalog?category=' + encodeURIComponent(name)}>
              <img src={image} alt="" loading="lazy" />
              <span>{name} <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="fashion-section" aria-labelledby="new-title">
        <div className="fashion-heading"><h2 id="new-title">Выбор BUNNY</h2><Link to="/catalog">Все товары ↗</Link></div>
        {loading ? <p>Загрузка…</p> : error ? <p>{error} <button type="button" onClick={refetch}>Повторить</button></p> : (
          <ProductGrid products={[data?.[0], data?.[3], data?.[6], data?.[10]].filter(Boolean)} onAddToCart={handleAdd} onMessage={setMessage} />
        )}
      </section>
      <Toast message={message} onClose={closeMessage} />
    </>
  )
}



