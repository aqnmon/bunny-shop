import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '../context/ThemeContext.jsx'
import { AuthProvider } from '../context/AuthContext.jsx'
import { CartProvider } from '../context/CartContext.jsx'


export const testProducts = [
  { id: 1, name: 'Худи Test',     category: 'Худи',     price: 10000, rating: 4.5, reviewsCount: 10, color: '#ffffff', isNew: true },
  { id: 2, name: 'Футболка Test', category: 'Футболки', price: 5000,  rating: 4.0, reviewsCount: 5,  color: '#eeeeee', isNew: false },
  { id: 3, name: 'Куртка Test',   category: 'Куртки',   price: 30000, rating: 4.8, reviewsCount: 20, color: '#dddddd', isNew: false },
]


export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>{ui}</CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>,
  )
}


export function mockFetchSuccess(data) {
  return vi.fn().mockResolvedValue({ ok: true, json: async () => data })
}
