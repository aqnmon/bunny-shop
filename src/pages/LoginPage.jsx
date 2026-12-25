import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { useAuth } from '../hooks/useAuth.js'
import { validateLogin } from '../validation.js'
import FormField from '../components/FormField.jsx'
import Button from '../components/Button.jsx'

export default function LoginPage() {
  usePageTitle('Вход')
  const { isAuthenticated, signIn } = useAuth()
  const location = useLocation()


  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const from = location.state?.from?.pathname || '/'
  if (isAuthenticated) return <Navigate to={from} replace />

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))                                 
    setFormError('')

    setErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()                                           
    const newErrors = validateLogin(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const result = signIn(values.email, values.password)
    if (!result.ok) setFormError(result.error)

  }

  return (
    <section className="form-page">
      <h1 className="page-title">Вход</h1>
      {from !== '/' && <p className="page-text">Чтобы открыть эту страницу, нужно войти.</p>}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField label="Email" name="email" error={errors.email}>
          <input
            id="email" name="email" type="email" className={errors.email ? 'input input--error' : 'input'}
            value={values.email} onChange={handleChange} autoComplete="email"
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined}
          />
        </FormField>

        <FormField label="Пароль" name="password" error={errors.password}>
          <input
            id="password" name="password" type="password" className={errors.password ? 'input input--error' : 'input'}
            value={values.password} onChange={handleChange} autoComplete="current-password"
            aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'password-error' : undefined}
          />
        </FormField>

        {formError && <p className="form-error" role="alert">{formError}</p>}

        <Button type="submit">Войти</Button>
      </form>

      <p className="form-hint">Нет аккаунта? <Link to="/register" className="text-link">Зарегистрироваться</Link></p>
    </section>
  )
}
