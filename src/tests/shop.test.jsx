import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { CartProvider } from '../context/CartContext.jsx'
import { useCart } from '../hooks/useCart.js'
import CatalogPage from '../pages/CatalogPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import ProtectedRoute from '../components/ProtectedRoute.jsx'
import { renderWithProviders, testProducts, mockFetchSuccess } from './testUtils.jsx'

afterEach(() => vi.unstubAllGlobals())

describe('Магазин BUNNY', () => {
  it('фильтрует каталог и находит товар по названию', async () => {
    vi.stubGlobal('fetch', mockFetchSuccess(testProducts))
    const user = userEvent.setup()
    renderWithProviders(<CatalogPage />, { route: '/catalog' })
    await screen.findByText('Худи Test')
    await user.click(screen.getByRole('button', { name: 'Футболки' }))
    expect(screen.getByText('Футболка Test')).toBeInTheDocument()
    expect(screen.queryByText('Худи Test')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Все' }))
    await user.type(screen.getByRole('searchbox', { name: 'Поиск по названию' }), 'Куртка')
    await waitFor(() => expect(screen.queryByText('Худи Test')).not.toBeInTheDocument())
    expect(screen.getByText('Куртка Test')).toBeInTheDocument()
  })

  it('хранит размеры отдельно и считает сумму корзины', () => {
    const { result } = renderHook(() => useCart(), { wrapper: CartProvider })
    act(() => {
      result.current.addToCart(testProducts[0], 2, 'S')
      result.current.addToCart(testProducts[0], 1, 'M')
    })
    expect(result.current.cartItems).toHaveLength(2)
    expect(result.current.totalCount).toBe(3)
    expect(result.current.totalPrice).toBe(30000)
    expect(JSON.parse(localStorage.getItem('bunny_cart'))).toHaveLength(2)
  })

  it('показывает ошибки пустой формы входа', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginPage />, { route: '/login' })
    await user.click(await screen.findByRole('button', { name: 'Войти' }))
    expect(screen.getByText('Введите email')).toBeInTheDocument()
    expect(screen.getByText('Введите пароль')).toBeInTheDocument()
  })

  it('сохраняет изменения профиля', async () => {
    const account = { name: 'Покупатель', email: 'customer@example.com', password: 'example123' }
    localStorage.setItem('bunny_users', JSON.stringify([account]))
    localStorage.setItem('bunny_user', JSON.stringify({ name: account.name, email: account.email }))
    const user = userEvent.setup()
    renderWithProviders(
      <Routes><Route element={<ProtectedRoute />}><Route path="/profile" element={<ProfilePage />} /></Route></Routes>,
      { route: '/profile' },
    )
    await user.click(await screen.findByRole('button', { name: 'Изменить' }))
    await user.clear(screen.getByLabelText('Имя'))
    await user.type(screen.getByLabelText('Имя'), 'Новый покупатель')
    await user.click(screen.getByRole('button', { name: 'Сохранить' }))
    expect(await screen.findByText('Данные сохранены')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('bunny_users'))[0].name).toBe('Новый покупатель')
  })
})
