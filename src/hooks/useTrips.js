import { v4 as uuidv4 } from 'uuid'
import useLocalStorage from './useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { getItem, setItem } from '../utils/storage'

export default function useTrips() {
  const [trips, setTrips] = useLocalStorage(STORAGE_KEYS.TRIPS, [])

  const createTrip = (data) => {
    const now = new Date().toISOString()
    const trip = { id: uuidv4(), ...data, createdAt: now, updatedAt: now }
    setTrips(prev => [trip, ...prev])
    // Init empty schedules for new trip
    const schedules = getItem(STORAGE_KEYS.SCHEDULES, {})
    schedules[trip.id] = {}
    setItem(STORAGE_KEYS.SCHEDULES, schedules)
    return trip
  }

  const updateTrip = (id, data) => {
    setTrips(prev =>
      prev.map(t => t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t)
    )
  }

  const deleteTrip = (id) => {
    setTrips(prev => prev.filter(t => t.id !== id))
    const schedules = getItem(STORAGE_KEYS.SCHEDULES, {})
    delete schedules[id]
    setItem(STORAGE_KEYS.SCHEDULES, schedules)
  }

  const getTrip = (id) => trips.find(t => t.id === id)

  const searchTrips = (query) => {
    if (!query) return trips
    const q = query.toLowerCase()
    return trips.filter(t =>
      t.title.toLowerCase().includes(q) || t.destination.toLowerCase().includes(q)
    )
  }

  return { trips, createTrip, updateTrip, deleteTrip, getTrip, searchTrips }
}
