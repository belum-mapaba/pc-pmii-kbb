'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

// Cached user data to prevent infinite loops
let cachedUser: any = null
let userCacheInitialized = false

// Hook to get user from localStorage safely
export function useUser<T = any>(): T | null {
  // Use lazy initialization with the cached value
  const [user, setUser] = useState<T | null>(() => {
    // Only run on client
    if (typeof window === 'undefined') return null
    
    // Return cached value if available
    if (userCacheInitialized) {
      return cachedUser
    }
    
    // Initialize cache
    try {
      const userData = localStorage.getItem('user')
      cachedUser = userData ? JSON.parse(userData) : null
      userCacheInitialized = true
      return cachedUser
    } catch {
      cachedUser = null
      userCacheInitialized = true
      return null
    }
  })

  return user
}

// Hook to check if component is mounted on client
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false)
  
  // Use ref to track if we've already set mounted
  const mountedRef = useRef(false)
  
  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true
      // Use requestAnimationFrame to defer setState
      requestAnimationFrame(() => {
        setMounted(true)
      })
    }
  }, [])
  
  return mounted
}

// Custom hook to safely access localStorage on client side
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(error)
    }
  }, [key, storedValue])

  return [storedValue, setValue]
}

// Clear user cache (for logout)
export function clearUserCache() {
  cachedUser = null
  userCacheInitialized = false
}
