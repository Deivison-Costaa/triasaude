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

type HealthContextType = {
  healthData: HealthData | null
  hasHealthData: boolean
  hydrated: boolean
  saveHealthData: (data: HealthData) => void
  clearHealthData: () => void
}

const HEALTH_KEY = 'triasaude:health'

const HealthContext = createContext<HealthContextType | undefined>(undefined)

export function HealthProvider({ children }: { children: React.ReactNode }) {
  const [healthData, setHealthData] = useState<HealthData | null>(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const rawHealth = localStorage.getItem(HEALTH_KEY)
      if (rawHealth) setHealthData(JSON.parse(rawHealth))
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true)
  }, [])

  const saveHealthData = useCallback((data: HealthData) => {
    setHealthData(data)
    localStorage.setItem(HEALTH_KEY, JSON.stringify(data))
  }, [])

  const clearHealthData = useCallback(() => {
    setHealthData(null)
    localStorage.removeItem(HEALTH_KEY)
  }, [])

  const value = useMemo<HealthContextType>(
    () => ({
      healthData,
      hasHealthData: !!healthData,
      hydrated,
      saveHealthData,
      clearHealthData,
    }),
    [healthData, hydrated, saveHealthData, clearHealthData],
  )

  return (
    <HealthContext.Provider value={value}>{children}</HealthContext.Provider>
  )
}

export function useHealth() {
  const ctx = useContext(HealthContext)
  if (!ctx) throw new Error('useHealth deve ser usado dentro de HealthProvider')
  return ctx
}
