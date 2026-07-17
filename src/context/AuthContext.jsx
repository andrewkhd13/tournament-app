import { createContext, useContext, useState } from 'react'
import { useExtraUsers } from '../hooks/useExtraUsers'

const AuthContext = createContext(null)

const BASE_USERS = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', playerId: 3, playerName: 'Андрей Холод' },
  { id: 2, username: 'stepan', password: '1234', role: 'player', playerId: 1, playerName: 'Степан Золотухин' },
  { id: 3, username: 'nastya_k', password: '1234', role: 'player', playerId: 2, playerName: 'Настя Кабилова' },
  { id: 5, username: 'ksyusha', password: '1234', role: 'player', playerId: 4, playerName: 'Ксюша Смолярчук' },
  { id: 6, username: 'yura', password: '1234', role: 'player', playerId: 5, playerName: 'Юрий Дмитриев' },
  { id: 7, username: 'arina', password: '1234', role: 'player', playerId: 6, playerName: 'Арина Зарубина' },
  { id: 8, username: 'anya', password: '1234', role: 'player', playerId: 7, playerName: 'Аня Хламенок' },
  { id: 9, username: 'ramina', password: '1234', role: 'player', playerId: 8, playerName: 'Рамина Тарабрина' },
  { id: 10, username: 'egor', password: '1234', role: 'player', playerId: 11, playerName: 'Егор Малахов' },
  { id: 11, username: 'dasha_b', password: '1234', role: 'player', playerId: 12, playerName: 'Даша Бобренок' },
  { id: 12, username: 'roma', password: '1234', role: 'player', playerId: 13, playerName: 'Рома Анохин' },
  { id: 13, username: 'artem', password: '1234', role: 'player', playerId: 14, playerName: 'Артем Гавришкив' },
  { id: 14, username: 'vika', password: '1234', role: 'player', playerId: 15, playerName: 'Вика' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tournament_user')
    return saved ? JSON.parse(saved) : null
  })
  const { extraUsers, addUser, loading: extraUsersLoading } = useExtraUsers()

  const allUsers = [...BASE_USERS, ...extraUsers]

  const login = (username, password) => {
    const found = allUsers.find(u => u.username === username && u.password === password)
    if (found) {
      const { password: _, ...safeUser } = found
      setUser(safeUser)
      localStorage.setItem('tournament_user', JSON.stringify(safeUser))
      return { ok: true }
    }
    return { ok: false, error: 'Неверный логин или пароль' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('tournament_user')
  }

  // Создание нового игрока с аккаунтом (только для админа)
  const createPlayerAccount = async ({ playerName, playerId, username, password }) => {
    const exists = allUsers.find(u => u.username === username)
    if (exists) return { ok: false, error: 'Логин уже занят' }

    const newUser = {
      id: Date.now(),
      username,
      password,
      role: 'player',
      playerId,
      playerName,
    }
    const ok = await addUser(newUser)
    if (!ok) return { ok: false, error: 'Не удалось сохранить аккаунт, попробуй ещё раз' }
    return { ok: true, user: newUser }
  }

  const isAdmin = user?.role === 'admin'
  const isPlayer = user?.role === 'player'

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, isPlayer, allUsers, createPlayerAccount, extraUsersLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
