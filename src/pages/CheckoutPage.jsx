import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { validateCheckout } from '../validation.js'
import FormField, { FieldGroup } from '../components/FormField.jsx'
import Button from '../components/Button.jsx'
import { formatPrice } from '../utils.js'
import { getCartItemKey } from '../data/productSizes.js'
import { saveOrder } from '../data/orders.js'

const cities = ['Алматы', 'Астана', 'Шымкент', 'Караганда', 'Другой город']

export default function CheckoutPage() {
  usePageTitle('Оформление заказа')
  const { cartItems, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()


  const [values, setValues] = useState({
    fullName: user.name, phone: '', city: '', customCity: '', address: '', delivery: 'courier', comment: '',
  })
  const [errors, setErrors] = useState({})

  if (cartItems.some((item) => !item.size)) return <Navigate to="/cart" replace />

  if (cartItems.length === 0) {
    return (
      <section className="empty">
        <h1 className="page-title">Нечего оформлять</h1>
        <p>Корзина пуста.</p>
        <Link to="/catalog" className="btn btn--primary">Перейти в каталог</Link>
      </section>
    )
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      const next = { ...prev }
      delete next[name]

      if (name === 'delivery') delete next.address
      if (name === 'city') delete next.customCity
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newErrors = validateCheckout(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const order = {
      orderId: Date.now().toString().slice(-6),
      total: totalPrice,
      fullName: values.fullName.trim(),
      delivery: values.delivery,
      city: values.city === 'Другой город' ? values.customCity.trim() : values.city,
      address: values.address.trim(),
      phone: values.phone.trim(),
      comment: values.comment.trim(),
    }
    saveOrder(user.email, order)
    clearCart()
    navigate('/order-success', { state: order })
  }

  const inputClass = (name) => (errors[name] ? 'input input--error' : 'input')
  const ariaFor = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section>
      <h1 className="page-title">Оформление заказа</h1>

      <div className="checkout">
        <form className="form" onSubmit={handleSubmit} noValidate>
          <FormField label="Получатель" name="fullName" error={errors.fullName}>
            <input id="fullName" name="fullName" type="text" className={inputClass('fullName')} value={values.fullName} onChange={handleChange} {...ariaFor('fullName')} />
          </FormField>

          <FormField label="Телефон" name="phone" error={errors.phone}>
            <input id="phone" name="phone" type="tel" placeholder="+7 700 000 00 00" className={inputClass('phone')} value={values.phone} onChange={handleChange} autoComplete="tel" {...ariaFor('phone')} />
          </FormField>

          <FieldGroup legend="Способ получения" name="delivery">
            <label className="option">
              <input type="radio" name="delivery" value="courier" checked={values.delivery === 'courier'} onChange={handleChange} />
              Курьер
            </label>
            <label className="option">
              <input type="radio" name="delivery" value="pickup" checked={values.delivery === 'pickup'} onChange={handleChange} />
              Самовывоз
            </label>
          </FieldGroup>

          <FormField label="Город" name="city" error={errors.city}>
            <select id="city" name="city" className={inputClass('city')} value={values.city} onChange={handleChange} {...ariaFor('city')}>
              <option value="">Выберите город</option>
              {cities.map((city) => <option key={city} value={city}>{city}</option>)}
            </select>
          </FormField>

          {values.city === 'Другой город' && (
            <FormField label="Название города" name="customCity" error={errors.customCity}>
              <input id="customCity" name="customCity" type="text" className={inputClass('customCity')} value={values.customCity} onChange={handleChange} {...ariaFor('customCity')} />
            </FormField>
          )}


          {values.delivery === 'courier' && (
            <FormField label="Адрес доставки" name="address" error={errors.address}>
              <input id="address" name="address" type="text" className={inputClass('address')} value={values.address} onChange={handleChange} autoComplete="street-address" {...ariaFor('address')} />
            </FormField>
          )}

          <FormField label="Комментарий к заказу" name="comment">
            <textarea id="comment" name="comment" rows="3" className="input" value={values.comment} onChange={handleChange} />
          </FormField>

          <Button type="submit">Подтвердить заказ</Button>
        </form>

        <aside className="summary">
          <h2 className="summary__title">Ваш заказ</h2>
          <ul className="summary__list">
            {cartItems.map((item) => (
              <li key={getCartItemKey(item)}>
                <span>{item.name}{item.size ? ` (${item.size})` : ''} × {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="cart-total__sum">Итого: {formatPrice(totalPrice)}</p>
        </aside>
      </div>
    </section>
  )
}
