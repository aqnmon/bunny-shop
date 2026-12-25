import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { CartProvider } from '../context/CartContext.jsx'
import { useCart } from '../hooks/useCart.js'
import CatalogPage from '../pages/CatalogPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'
import ProfilePage from '../pages/ProfilePage.jsx'
import ProtectedRoute from '../components/ProtectedRoute.jsx'
import Header from '../components/Header.jsx'
import Pagination from '../components/Pagination.jsx'
import CartPage from '../pages/CartPage.jsx'
import ProductDetailsPage from '../pages/ProductDetailsPage.jsx'
import RegisterPage from '../pages/RegisterPage.jsx'
import CheckoutPage from '../pages/CheckoutPage.jsx'
import OrderSuccessPage from '../pages/OrderSuccessPage.jsx'
import { renderWithProviders, testProducts, mockFetchSuccess } from './testUtils.jsx'

afterEach(() => vi.unstubAllGlobals())

describe('Магазин BUNNY', () => {
  it('фильтрует каталог и находит товар по названию', async () => {
    vi.stubGlobal('fetch', mockFetchSuccess(testProducts))
    const user = userEvent.setup()
    const catalog = renderWithProviders(<CatalogPage />, { route: '/catalog' })
    await screen.findByText('Худи Test')
    await user.click(screen.getByRole('button', { name: 'Футболки' }))
    expect(screen.getByText('Футболка Test')).toBeInTheDocument()
    expect(screen.queryByText('Худи Test')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Все' }))
    await user.type(screen.getByRole('searchbox', { name: 'Поиск по названию' }), 'Куртка')
    await waitFor(() => expect(screen.queryByText('Худи Test')).not.toBeInTheDocument())
    expect(screen.getByText('Куртка Test')).toBeInTheDocument()
    await user.selectOptions(screen.getByRole('combobox', { name: 'Сортировка' }), 'price-asc')
    await user.click(screen.getByRole('button', { name: 'В избранное' }))
    expect(screen.getByRole('button', { name: 'Убрать из избранного' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Убрать из избранного' }))
    await user.click(screen.getByRole('button', { name: 'В корзину' }))
    expect(screen.getByText('Выберите размер')).toBeInTheDocument()
    await user.selectOptions(screen.getByRole('combobox', { name: 'Размер: Куртка Test' }), 'M')
    await user.click(screen.getByRole('button', { name: 'В корзину' }))
    expect(await screen.findByRole('status')).toHaveTextContent('добавлен в корзину')
    catalog.unmount()

    vi.stubGlobal('fetch', vi.fn(async (url) => ({
      ok: true,
      json: async () => url === '/reviews.json'
        ? [{ id: 1, productId: 1, author: 'Покупатель', rating: 5, text: 'Хорошее худи', date: '2026-01-01' }]
        : testProducts,
    })))
    const details = renderWithProviders(
      <Routes><Route path="/product/:id" element={<ProductDetailsPage />} /></Routes>,
      { route: '/product/1' },
    )
    await user.click(await screen.findByRole('tab', { name: 'Размеры' }))
    expect(screen.getByRole('table')).toBeInTheDocument()
    await user.keyboard('{ArrowRight}')
    expect(await screen.findByText('Хорошее худи')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Как проходит доставка?' }))
    expect(screen.getByRole('button', { name: 'Как проходит доставка?' })).toHaveAttribute('aria-expanded', 'true')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Размер' }), 'L')
    await user.click(screen.getByRole('button', { name: 'Увеличить количество' }))
    await user.click(screen.getByRole('button', { name: 'В избранное' }))
    expect(screen.getByRole('button', { name: 'Убрать из избранного' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'В корзину' }))
    expect(await screen.findByRole('status')).toHaveTextContent('добавлен в корзину')
    details.unmount()

    const changePage = vi.fn()
    renderWithProviders(<Pagination currentPage={1} totalPages={3} onPageChange={changePage} />)
    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Вперёд' }))
    expect(changePage).toHaveBeenCalledWith(2)
  })

  it('хранит размеры и обрабатывает кнопки корзины', async () => {
    const { result, unmount } = renderHook(() => useCart(), { wrapper: CartProvider })
    act(() => {
      result.current.addToCart(testProducts[0], 2, 'S')
      result.current.addToCart(testProducts[0], 1, 'M')
    })
    expect(result.current.cartItems).toHaveLength(2)
    expect(result.current.totalCount).toBe(3)
    expect(result.current.totalPrice).toBe(30000)
    expect(JSON.parse(localStorage.getItem('bunny_cart'))).toHaveLength(2)
    unmount()
    const user = userEvent.setup()
    const cart = renderWithProviders(<CartPage />, { route: '/cart' })
    const firstItem = screen.getAllByRole('listitem')[0]
    await user.click(within(firstItem).getByRole('button', { name: 'Увеличить количество' }))
    expect(screen.getByText('Товаров: 4')).toBeInTheDocument()
    await user.click(within(firstItem).getByRole('button', { name: 'Уменьшить количество' }))
    expect(screen.getByText('Товаров: 3')).toBeInTheDocument()
    await user.click(within(firstItem).getByRole('button', { name: 'Удалить' }))
    await user.click(screen.getByRole('button', { name: 'Очистить корзину' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Отмена' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Очистить корзину' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Очистить корзину' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Очистить' }))
    expect(screen.getByRole('heading', { name: 'Корзина пуста' })).toBeInTheDocument()
    cart.unmount()
    localStorage.setItem('bunny_cart', JSON.stringify([{ ...testProducts[0], size: 'S', cartKey: '1:S', quantity: 1 }]))
    localStorage.setItem('bunny_user', JSON.stringify({ name: 'Покупатель', email: 'customer@example.com' }))
    renderWithProviders(
      <Routes><Route element={<ProtectedRoute />}>
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
      </Route></Routes>,
      { route: '/checkout' },
    )
    await user.click(await screen.findByRole('button', { name: 'Подтвердить заказ' }))
    expect(screen.getByText('Введите номер телефона')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Телефон'), '+77001234567')
    await user.selectOptions(screen.getByLabelText('Город'), 'Алматы')
    await user.click(screen.getByRole('radio', { name: 'Самовывоз' }))
    await user.click(screen.getByRole('button', { name: 'Подтвердить заказ' }))
    expect(await screen.findByText('Спасибо за заказ, Покупатель!')).toBeInTheDocument()
    const orders = JSON.parse(localStorage.getItem('bunny_orders_customer@example.com'))
    expect(orders).toHaveLength(1)
    expect(orders[0]).toMatchObject({ status: 'Оформлен', total: 10000 })
  })

  it('проверяет вход и сброс формы регистрации', async () => {
    const user = userEvent.setup()
    const registration = renderWithProviders(<RegisterPage />, { route: '/register' })
    await user.type(screen.getByLabelText('Имя'), 'Покупатель')
    await user.click(screen.getByRole('button', { name: 'Сбросить' }))
    expect(screen.getByLabelText('Имя')).toHaveValue('')
    await user.type(screen.getByLabelText('Имя'), 'Покупатель')
    await user.type(screen.getByLabelText('Email'), 'customer@example.com')
    await user.type(screen.getByLabelText('Пароль (минимум 6 символов)'), 'example123')
    await user.type(screen.getByLabelText('Возраст'), '25')
    await user.selectOptions(screen.getByLabelText('Страна'), 'Казахстан')
    await user.click(screen.getByRole('radio', { name: 'Женский' }))
    await user.click(screen.getByRole('checkbox', { name: 'Худи' }))
    await user.click(screen.getByRole('button', { name: 'Зарегистрироваться' }))
    expect(await screen.findByText('Форма успешно отправлена')).toBeInTheDocument()
    registration.unmount()
    renderWithProviders(
      <Routes><Route path="/login" element={<LoginPage />} /><Route path="/" element={<p>Главная страница</p>} /></Routes>,
      { route: '/login' },
    )
    await user.click(await screen.findByRole('button', { name: 'Войти' }))
    expect(screen.getByText('Введите email')).toBeInTheDocument()
    expect(screen.getByText('Введите пароль')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Email'), 'customer@example.com')
    await user.type(screen.getByLabelText('Пароль'), 'example123')
    await user.click(screen.getByRole('button', { name: 'Войти' }))
    expect(await screen.findByText('Главная страница')).toBeInTheDocument()
  })

  it('сохраняет изменения профиля', async () => {
    const account = { name: 'Покупатель', email: 'customer@example.com', password: 'example123' }
    localStorage.setItem('bunny_users', JSON.stringify([account]))
    localStorage.setItem('bunny_user', JSON.stringify({ name: account.name, email: account.email }))
    localStorage.setItem('bunny_orders_customer@example.com', JSON.stringify([
      { id: '123456', date: '2026-01-01T00:00:00.000Z', total: 10000, status: 'Оформлен' },
    ]))
    const user = userEvent.setup()
    renderWithProviders(
      <><Header /><Routes>
        <Route element={<ProtectedRoute />}><Route path="/profile" element={<ProfilePage />} /></Route>
        <Route path="/login" element={<p>Страница входа</p>} />
      </Routes></>,
      { route: '/profile' },
    )
    const themeButton = (await screen.findAllByRole('button', { name: 'Включить тёмную тему' }))[0]
    expect(await screen.findByText('Заказ №123456')).toBeInTheDocument()
    await user.click(themeButton)
    expect(document.documentElement.dataset.theme).toBe('dark')
    await user.click(screen.getAllByRole('button', { name: 'Включить светлую тему' })[0])
    await user.click(screen.getByRole('button', { name: 'Открыть меню' }))
    expect(screen.getByRole('button', { name: 'Закрыть меню' })).toHaveAttribute('aria-expanded', 'true')
    await user.click((await screen.findAllByRole('link', { name: 'Профиль' }))[0])
    expect(screen.getByRole('button', { name: 'Открыть меню' })).toHaveAttribute('aria-expanded', 'false')
    await user.click(screen.getByRole('button', { name: 'Открыть меню' }))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Открыть меню' })).toHaveAttribute('aria-expanded', 'false')
    await user.click(await screen.findByRole('button', { name: 'Изменить' }))
    await user.click(screen.getByRole('button', { name: 'Отмена' }))
    await user.click(screen.getByRole('button', { name: 'Изменить' }))
    await user.clear(screen.getByLabelText('Имя'))
    await user.type(screen.getByLabelText('Имя'), 'Новый покупатель')
    await user.clear(screen.getByLabelText('Email'))
    await user.type(screen.getByLabelText('Email'), 'new@example.com')
    await user.click(screen.getByRole('button', { name: 'Сохранить' }))
    expect(await screen.findByText('Данные сохранены')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('bunny_users'))[0].name).toBe('Новый покупатель')
    expect(JSON.parse(localStorage.getItem('bunny_orders_new@example.com'))).toHaveLength(1)
    await user.click(screen.getByRole('button', { name: 'Выйти' }))
    expect(await screen.findByText('Страница входа')).toBeInTheDocument()
  })
})
