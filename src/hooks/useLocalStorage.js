import { useState, useEffect } from 'react'

/**
 * Verileri tarayıcının LocalStorage alanında kalıcı olarak saklayan özel React hook'u.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item !== null ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`LocalStorage okuma hatası (${key}):`, error)
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.warn(`LocalStorage yazma hatası (${key}):`, error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
