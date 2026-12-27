import Icon from '../components/Icon.jsx'
import { useState, useEffect, useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, sortOptions } from '../data/catalogOptions.js'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductStats from '../components/ProductStats.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import Pagination from '../components/Pagination.jsx'
import Button from '../components/Button.jsx'
import Toast from '../components/Toast.jsx'
import { useCart } from '../hooks/useCart.js'
import { useFetch } from '../hooks/useFetch.js'
import { useDebounce } from '../hooks/useDebounce.js'
import { usePageTitle } from '../hooks/usePageTitle.js'

const PAGE_SIZE = 12

export default function CatalogPage() {
  const { addToCart } = useCart()
  const { data, loading, error, refetch } = useFetch('/products.json')

  const products = useMemo(() => data ?? [], [data])
  const availableCategories = useMemo(
    () => [...new Set([...categories, ...products.map((product) => product.category).filter(Boolean)])],
    [products],
  )

  const [searchParams, setSearchParams] = useSearchParams()
  const selectedCategory = searchParams.get('category') || 'Все'
  const sortBy = searchParams.get('sort') || 'default'
  const requestedPage = Number(searchParams.get('page'))
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1
  const searchInput = searchParams.get('q') || ''
  const debouncedSearch = useDebounce(searchInput, 500)
  const searchQuery = searchInput ? debouncedSearch : ''
  const [toastMessage, setToastMessage] = useState('')

  const updateParams = (changes) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      Object.entries(changes).forEach(([key, value]) => {
        const isDefault = !value || value === 'Все' || value === 'default' || (key === 'page' && value === 1)
        if (isDefault) next.delete(key)
        else next.set(key, value)
      })
      return next
    })
  }

  const handleSearch = (event) => {
    const value = event.target.value
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (value) next.set('q', value)
      else next.delete('q')
      next.delete('page')
      return next
    }, { replace: true })
  }

  usePageTitle(selectedCategory === 'Все' ? 'Каталог' : `Каталог: ${selectedCategory}`)



  const visibleProducts = useMemo(() => {

    const filtered = products.filter((product) => {
      const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      return matchesCategory && matchesSearch
    })
    return filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      return a.id - b.id
    })
  }, [products, selectedCategory, searchQuery, sortBy])

  const totalPages = Math.ceil(visibleProducts.length / PAGE_SIZE)
  const safePage = Math.min(currentPage, Math.max(totalPages, 1))
  const pageProducts = useMemo(
    () => visibleProducts.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [visibleProducts, safePage],
  )

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [safePage])

  const handleCategory = (category) => updateParams({ category, page: 1 })
  const handleSort = (event) => updateParams({ sort: event.target.value, page: 1 })
  const handlePage = (page) => updateParams({ page })
  const handleReset = () => setSearchParams({})


  const handleAddToCart = useCallback((product, quantity = 1, size) => {
    addToCart(product, quantity, size)
    setToastMessage(`«${product.name}» добавлен в корзину`)
  }, [addToCart])
  const closeToast = useCallback(() => setToastMessage(''), [])

  let content
  if (error) {
    content = (
      <div className="empty">
        <p>{error}</p>
        <Button onClick={refetch}>Повторить запрос</Button>
      </div>
    )
  } else if (!loading && visibleProducts.length === 0) {
    content = (
      <div className="empty">
        <p>Ничего не найдено. Попробуйте изменить запрос или категорию.</p>
        <Button variant="outline" onClick={handleReset}>Сбросить фильтры</Button>
      </div>
    )
  } else {

    content = <ProductGrid loading={loading} products={pageProducts} onAddToCart={handleAddToCart} onMessage={setToastMessage} />
  }

  return (
    <section className="catalog-page">
      <h1 className="page-title">Каталог</h1>

      <div className="toolbar">
        <CategoryFilter categories={availableCategories} activeCategory={selectedCategory} onChange={handleCategory} />
        <input
          type="search"
          name="q"
          className="input"
          placeholder="Поиск по названию"
          value={searchInput}
          onChange={handleSearch}
          aria-label="Поиск по названию"
        />
        <div className="catalog-sort"><Icon name="sort" size={19} /><select name="sort" className="input" value={sortBy} onChange={handleSort} aria-label="Сортировка">
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select><Icon name="chevron-down" size={16} /></div>
      </div>

      {!loading && !error && <ProductStats products={visibleProducts} />}

      {content}

      <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={handlePage} />
      <Toast message={toastMessage} onClose={closeToast} />
    </section>
  )
}