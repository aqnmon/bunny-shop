import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import { usePageTitle } from '../hooks/usePageTitle.js'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import FormField from '../components/FormField.jsx'
import { validateProfile } from '../validation.js'
import { readOrders } from '../data/orders.js'
import { formatPrice } from '../utils.js'

export default function ProfilePage() {
  usePageTitle('Профиль')
  const { user, logout, updateProfile } = useAuth()
  const orders = readOrders(user.email)
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [values, setValues] = useState({ name: user.name, email: user.email })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  const startEditing = () => {
    setValues({ name: user.name, email: user.email })
    setErrors({})
    setMessage('')
    setEditing(true)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined, form: undefined }))
  }

  const handleSave = (event) => {
    event.preventDefault()
    const nextErrors = validateProfile(values)
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); return }
    const result = updateProfile(values)
    if (!result.ok) { setErrors({ form: result.error }); return }
    setEditing(false)
    setMessage('Данные сохранены')
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <section className="account-page" aria-labelledby="account-title">
      <div className="account-card">
        <div className="account-card__heading">
          <div className="account-card__avatar" aria-hidden="true"><Icon name="user" size={26} /></div>
          <h1 id="account-title">Профиль</h1>
        </div>
        {editing ? (
          <form className="form account-card__form" onSubmit={handleSave} noValidate>
            <FormField name="name" label="Имя" error={errors.name}>
              <input id="name" name="name" className="input" value={values.name} onChange={handleChange} autoComplete="name" aria-invalid={Boolean(errors.name)} />
            </FormField>
            <FormField name="email" label="Email" error={errors.email}>
              <input id="email" name="email" type="email" className="input" value={values.email} onChange={handleChange} autoComplete="email" aria-invalid={Boolean(errors.email)} />
            </FormField>
            {errors.form && <p className="form-error" role="alert">{errors.form}</p>}
            <div className="account-card__actions">
              <Button type="submit">Сохранить</Button>
              <Button variant="outline" onClick={() => setEditing(false)}>Отмена</Button>
            </div>
          </form>
        ) : (
          <>
            <dl className="account-card__details">
              <div><dt>Имя</dt><dd>{user.name}</dd></div>
              <div><dt>Email</dt><dd>{user.email}</dd></div>
            </dl>
            {message && <p className="account-card__message" role="status">{message}</p>}
            <div className="account-card__actions">
              <Button onClick={startEditing}>Изменить</Button>
              <Button variant="outline" onClick={handleLogout}>Выйти</Button>
            </div>
          </>
        )}
      </div>
      <section className="account-card account-orders" aria-labelledby="orders-title">
        <div className="account-orders__heading"><Icon name="bag" /><h2 id="orders-title">Заказы</h2></div>
        {orders.length === 0 ? (
          <p>У вас пока нет заказов.</p>
        ) : (
          <ul className="account-orders__list">
            {orders.map((order) => (
              <li key={order.id}>
                <strong>Заказ №{order.id}</strong>
                <span>{new Date(order.date).toLocaleDateString('ru-RU')} · {order.status}</span>
                <span>{formatPrice(order.total)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  )
}
