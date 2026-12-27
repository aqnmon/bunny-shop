import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { useAuth } from '../hooks/useAuth.js'
import { validateRegister } from '../validation.js'
import { categories } from '../data/catalogOptions.js'
import FormField, { FieldGroup } from '../components/FormField.jsx'
import Button from '../components/Button.jsx'

const countries = ['Казахстан', 'Россия', 'Узбекистан', 'Кыргызстан', 'Другая']
const genders = ['Женский', 'Мужской', 'Не указывать']
const interestOptions = categories.filter((category) => category !== 'Все')                     

const initialValues = {
  name: '', email: '', password: '', age: '', country: '', gender: '', interests: [], about: '',
}

export default function RegisterPage() {
  usePageTitle('Регистрация')
  const { isAuthenticated, register } = useAuth()

  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submittedData, setSubmittedData] = useState(null)                                          

  if (isAuthenticated) return <Navigate to="/" replace />

  const clearError = (name) => {
    setErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }


  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    clearError(name)
    setFormError('')
  }


  const handleInterestChange = (event) => {
    const { value, checked } = event.target
    setValues((prev) => ({
      ...prev,
      interests: checked ? [...prev.interests, value] : prev.interests.filter((item) => item !== value),
    }))
    clearError('interests')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newErrors = validateRegister(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const result = register(values)
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    setFormError('')
    setSubmittedData({ ...values, password: undefined })                                  
  }


  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
    setFormError('')
    setSubmittedData(null)
  }

  const inputClass = (name) => (errors[name] ? 'input input--error' : 'input')
  const ariaFor = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section className="form-page">
      <h1 className="page-title">Регистрация</h1>


      {submittedData && (
        <div className="form-success" role="status">
          <p><strong>Форма успешно отправлена</strong></p>
          <h2 className="data-block__title">Данные пользователя</h2>
          <dl className="profile">
            <dt>Имя</dt><dd>{submittedData.name}</dd>
            <dt>Email</dt><dd>{submittedData.email}</dd>
            <dt>Возраст</dt><dd>{submittedData.age}</dd>
            <dt>Страна</dt><dd>{submittedData.country}</dd>
            <dt>Пол</dt><dd>{submittedData.gender}</dd>
            <dt>Интересы</dt><dd>{submittedData.interests.join(', ')}</dd>
            {submittedData.about && (<><dt>О себе</dt><dd>{submittedData.about}</dd></>)}
          </dl>
          <div className="form-actions">
            <Link to="/login" className="btn btn--primary">Перейти ко входу</Link>
            <Button variant="outline" onClick={handleReset}>Очистить форму</Button>
          </div>
        </div>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <FormField label="Имя" name="name" error={errors.name}>
          <input id="name" name="name" type="text" className={inputClass('name')} value={values.name} onChange={handleChange} autoComplete="name" {...ariaFor('name')} />
        </FormField>

        <FormField label="Email" name="email" error={errors.email}>
          <input id="email" name="email" type="email" className={inputClass('email')} value={values.email} onChange={handleChange} autoComplete="email" {...ariaFor('email')} />
        </FormField>

        <FormField label="Пароль (минимум 6 символов)" name="password" error={errors.password}>
          <input id="password" name="password" type="password" className={inputClass('password')} value={values.password} onChange={handleChange} autoComplete="new-password" {...ariaFor('password')} />
        </FormField>

        <FormField label="Возраст" name="age" error={errors.age}>
          <input id="age" name="age" type="number" min="0" className={inputClass('age')} value={values.age} onChange={handleChange} {...ariaFor('age')} />
        </FormField>

        <FormField label="Страна" name="country" error={errors.country}>
          <select id="country" name="country" className={inputClass('country')} value={values.country} onChange={handleChange} {...ariaFor('country')}>
            <option value="">Выберите страну</option>
            {countries.map((country) => <option key={country} value={country}>{country}</option>)}
          </select>
        </FormField>

        <FieldGroup legend="Пол" name="gender" error={errors.gender}>
          {genders.map((gender) => (
            <label key={gender} className="option">
              <input type="radio" name="gender" value={gender} checked={values.gender === gender} onChange={handleChange} />
              {gender}
            </label>
          ))}
        </FieldGroup>

        <FieldGroup legend="Что вам интересно" name="interests" error={errors.interests}>
          {interestOptions.map((item) => (
            <label key={item} className="option">
              <input type="checkbox" name="interests" value={item} checked={values.interests.includes(item)} onChange={handleInterestChange} />
              {item}
            </label>
          ))}
        </FieldGroup>

        <FormField label="О себе (необязательно)" name="about">
          <textarea id="about" name="about" rows="3" className="input" value={values.about} onChange={handleChange} />
        </FormField>

        {formError && <p className="form-error" role="alert">{formError}</p>}

        <div className="form-actions">
          <Button type="submit">Зарегистрироваться</Button>
          <Button variant="outline" onClick={handleReset}>Сбросить</Button>
        </div>
      </form>

      <p className="form-hint">Уже есть аккаунт? <Link to="/login" className="text-link">Войти</Link></p>
    </section>
  )
}