import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// The server and hydration use the same snapshot. Only enhanced controls update.
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
