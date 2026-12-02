import { useSyncExternalStore } from 'react'

/* Какой кейс открыт (номер проекта или null). Общий «стор», чтобы монитор в 3D-сцене
   и окно в интерфейсе знали одно и то же. */
let current = null
const listeners = new Set()

export function openCase(i) {
  current = i
  listeners.forEach((l) => l())
}
export const closeCase = () => openCase(null)
export const isCaseOpen = () => current !== null

const subscribe = (l) => (listeners.add(l), () => listeners.delete(l))
const get = () => current
export const useOpenCase = () => useSyncExternalStore(subscribe, get, get)
