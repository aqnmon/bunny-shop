


const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateProfile({ name, email }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Введите имя'
  if (!email.trim()) errors.email = 'Введите email'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Введите email в формате name@example.com'
  return errors
}

export function validateLogin({ email, password }) {
  const errors = {}
  if (!email.trim()) errors.email = 'Введите email'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Введите email в формате name@example.com'
  if (!password) errors.password = 'Введите пароль'
  return errors
}

export function validateRegister({ name, email, password, age, country, gender, interests }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Введите имя'

  if (!email.trim()) errors.email = 'Введите email'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Введите email в формате name@example.com'

  if (password.length < 6) errors.password = 'Пароль должен содержать минимум 6 символов'

  if (age === '') errors.age = 'Укажите возраст'
  else if (Number(age) < 18) errors.age = 'Регистрация доступна с 18 лет'

  if (!country) errors.country = 'Выберите страну'
  if (!gender) errors.gender = 'Выберите один из вариантов'
  if (interests.length === 0) errors.interests = 'Выберите хотя бы одну категорию'
  return errors
}

export function validateCheckout({ fullName, phone, city, customCity = '', address, delivery }) {
  const errors = {}
  if (!fullName.trim()) errors.fullName = 'Введите имя получателя'

  const digits = phone.replace(/\D/g, '')                          
  if (!phone.trim()) errors.phone = 'Введите номер телефона'
  else if (digits.length < 10) errors.phone = 'Номер слишком короткий'

  if (!city) errors.city = 'Выберите город'
  else if (city === 'Другой город' && !customCity.trim()) errors.customCity = 'Введите название города'

  if (delivery === 'courier' && !address.trim()) errors.address = 'Введите адрес доставки'
  return errors
}
