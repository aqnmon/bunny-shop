import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Container from './Container.jsx'
import Icon from './Icon.jsx'
import Brand from './Brand.jsx'
import { useTheme } from '../hooks/useTheme.js'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'

const navItems = [
  { label: 'Главная', to: '/' },
  { label: 'Каталог', to: '/catalog' },
  { label: 'О нас', to: '/about' },
]

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const { isAuthenticated, isLoading } = useAuth()
  const { totalCount, favorites } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => { setIsMenuOpen(false) }, [pathname])
  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event) => { if (event.key === 'Escape') setIsMenuOpen(false) }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const themeButton = (
    <button type="button" className="header-icon" onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}
      title={theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}>
      <Icon name={theme === 'light' ? 'moon' : 'sun'} />
    </button>
  )
  const account = !isLoading && (isAuthenticated ? (
    <Link to="/profile" className="header-account" onClick={closeMenu}><Icon name="user" /> Профиль</Link>
  ) : <Link to="/login" className="header-account" onClick={closeMenu}><Icon name="user" /> Войти</Link>)

  return (
    <header className="header">
      <Container>
        <div className="header__inner">
          <Brand className="logo" onClick={closeMenu} />
          <div id="site-menu" className={isMenuOpen ? 'header__menu header__menu--open' : 'header__menu'}>
            <nav className="nav" aria-label="Основная навигация">
              {navItems.map(({ label, to }) => (
                <NavLink key={to} to={to} end={to === '/'} onClick={closeMenu} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
              ))}
            </nav>
            <div className="header__mobile-actions">{themeButton}{account}</div>
          </div>
          <div className="header__right">
            <Link to="/favorites" className="header-icon" aria-label="Избранное" title="Избранное" onClick={closeMenu}>
              <Icon name="heart" />{favorites.length > 0 && <span className="header-count">{favorites.length}</span>}
            </Link>
            <Link to="/cart" className="header-icon header-cart" aria-label={`Корзина, товаров: ${totalCount}`} title="Корзина" onClick={closeMenu}>
              <Icon name="bag" /><span className="header-action__label">Корзина</span>
              {totalCount > 0 && <span className="header-count">{totalCount}</span>}
            </Link>
            <div className="header__utilities">{themeButton}{account}</div>
            <button type="button" className="burger" aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={isMenuOpen} aria-controls="site-menu" onClick={() => setIsMenuOpen((open) => !open)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </Container>
    </header>
  )
}

