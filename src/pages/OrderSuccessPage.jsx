import { Link, Navigate, useLocation } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { formatPrice } from '../utils.js'

export default function OrderSuccessPage() {
  usePageTitle('Заказ оформлен')
  const { state } = useLocation()

  if (!state) return <Navigate to="/" replace />

  const deliveryText = state.delivery === 'courier'
    ? `Курьером: ${state.city}, ${state.address}`
    : `Самовывоз, ${state.city}`

  return (
    <section className="empty">
      <h1 className="page-title">Спасибо за заказ, {state.fullName}!</h1>
      <p>Номер заказа: {state.orderId}. Сумма: {formatPrice(state.total)}.</p>
      <p>{deliveryText}</p>
      <Link to="/catalog" className="btn btn--primary">Продолжить покупки</Link>
    </section>
  )
}
