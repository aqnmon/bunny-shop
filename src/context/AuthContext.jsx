import { createContext, useState, useEffect, useCallback, useMemo } from 'react'
import { moveOrders } from '../data/orders.js'

export const AuthContext = createContext(null)



const USERS_KEY = 'bunny_users'
const readUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)


  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem('bunny_user'))
        if (saved && typeof saved.name === 'string' && typeof saved.email === 'string') setUser(saved)
      } catch {

      }
      setIsLoading(false)
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  const login = useCallback((userData) => {
    setUser(userData)
    localStorage.setItem('bunny_user', JSON.stringify(userData))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('bunny_user')
  }, [])

  const updateProfile = useCallback(({ name, email }) => {
    if (!user) return { ok: false, error: 'Войдите в аккаунт' }
    const normalizedEmail = email.trim().toLowerCase()
    const users = readUsers()
    const index = users.findIndex((entry) => entry.email === user.email)
    if (index === -1) return { ok: false, error: 'Аккаунт не найден' }
    if (users.some((entry, i) => i !== index && entry.email === normalizedEmail)) {
      return { ok: false, error: 'Этот email уже используется' }
    }
    const changes = { name: name.trim(), email: normalizedEmail }
    moveOrders(user.email, normalizedEmail)
    users[index] = { ...users[index], ...changes }
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    login({ ...user, ...changes })
    return { ok: true }
  }, [user, login])


  const register = useCallback((data) => {
    const email = data.email.trim().toLowerCase()
    const users = readUsers()
    if (users.some((u) => u.email === email)) {
      return { ok: false, error: 'Пользователь с таким email уже зарегистрирован' }
    }
    users.push({ ...data, name: data.name.trim(), email })
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    return { ok: true }
  }, [])


  const signIn = useCallback((email, password) => {
    const found = readUsers().find((u) => u.email === email.trim().toLowerCase() && u.password === password)
    if (!found) return { ok: false, error: 'Неверный email или пароль' }
    const { password: _password, ...safeUser } = found
    login({ ...safeUser, role: 'customer' })
    return { ok: true }
  }, [login])

  const value = useMemo(
    () => ({ user, isAuthenticated: user !== null, isLoading, login, logout, register, signIn, updateProfile }),
    [user, isLoading, login, logout, register, signIn, updateProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
