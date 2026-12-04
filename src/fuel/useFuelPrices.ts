import { useCallback, useEffect, useRef, useState } from 'react'
import type { FuelPrices } from './types'

export type FuelStatus = 'loading' | 'ok' | 'error'

/**
 * Hakee Kuopion bensa E95 -hinnat tiedostosta /fuel-prices.json kerran käynnistyessä ja sen jälkeen
 * vain refresh()-kutsulla (Päivitä-nappi). Ei taustapollausta. Virheessä edelliset hinnat säilyvät.
 */
export function useFuelPrices() {
  const [prices, setPrices] = useState<FuelPrices | null>(null)
  const [status, setStatus] = useState<FuelStatus>('loading')
  const [refreshing, setRefreshing] = useState(false)
  const requestId = useRef(0)

  const refresh = useCallback(async () => {
    const id = ++requestId.current
    setRefreshing(true)
    try {
      const response = await fetch('/fuel-prices.json', { cache: 'no-store' })
      const isJson = (response.headers.get('content-type') ?? '').includes('application/json')
      if (!response.ok || !isJson) throw new Error(`HTTP ${response.status}`)
      const data = (await response.json()) as FuelPrices
      if (id !== requestId.current) return
      setPrices(data)
      setStatus('ok')
    } catch {
      if (id !== requestId.current) return
      setStatus('error')
    } finally {
      if (id === requestId.current) setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => void refresh(), 0)
    return () => clearTimeout(timer)
  }, [refresh])

  return { prices, status, refreshing, refresh }
}
