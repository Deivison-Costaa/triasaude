'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

export type HealthData = {
  age?: string
  sex?: string
  height?: string // cm
  weight?: string // kg
  temperature?: string // °C
  systolic?: string // mmHg
  diastolic?: string // mmHg
  heartRate?: string // bpm
  allergies?: string
  conditions?: string
  medications?: string
}

export type User = {
  name: string
  email: string
}

type UserContextType = {
  user: User | null
  healthData: HealthData | null
  isLoggedIn: boolean
  hasHealthData: boolean
  hydrated: boolean
  login: (user: User) => void
  logout: () => void
  saveHealthData: (data: HealthData) => void
}

const STORAGE_KEY = 'triasaude:user'
const HEALTH_KEY = 'triasaude:health'

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [healthData, setHealthData] = useState<HealthData | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const rawUser = localStorage.getItem(STORAGE_KEY)
      const rawHealth = localStorage.getItem(HEALTH_KEY)
      if (rawUser) setUser(JSON.parse(rawUser))
      if (rawHealth) setHealthData(JSON.parse(rawHealth))
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true)
  }, [])

  const login = useCallback((nextUser: User) => {
    setUser(nextUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setHealthData(null)
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(HEALTH_KEY)
  }, [])

  const saveHealthData = useCallback((data: HealthData) => {
    setHealthData(data)
    localStorage.setItem(HEALTH_KEY, JSON.stringify(data))
  }, [])

  const value = useMemo<UserContextType>(
    () => ({
      user,
      healthData,
      isLoggedIn: !!user,
      hasHealthData: !!healthData,
      hydrated,
      login,
      logout,
      saveHealthData,
    }),
    [user, healthData, hydrated, login, logout, saveHealthData],
  )

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser deve ser usado dentro de UserProvider')
  return ctx
}
