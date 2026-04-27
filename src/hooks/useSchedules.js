import { v4 as uuidv4 } from 'uuid'
import { getItem, setItem } from '../utils/storage'
import { STORAGE_KEYS } from '../utils/constants'
import { useState, useCallback } from 'react'

export default function useSchedules(tripId) {
  const [, forceUpdate] = useState(0)
  const refresh = () => forceUpdate(n => n + 1)

  const getAll = useCallback(() => {
    const all = getItem(STORAGE_KEYS.SCHEDULES, {})
    return all[tripId] || {}
  }, [tripId])

  const getForDay = useCallback((date) => {
    const all = getAll()
    return (all[date] || []).slice().sort((a, b) => a.order - b.order)
  }, [getAll])

  const save = (data) => {
    const all = getItem(STORAGE_KEYS.SCHEDULES, {})
    if (!all[tripId]) all[tripId] = {}
    all[tripId] = data
    setItem(STORAGE_KEYS.SCHEDULES, all)
    refresh()
  }

  const addSchedule = (date, item) => {
    const all = getAll()
    if (!all[date]) all[date] = []
    const newItem = { id: uuidv4(), order: all[date].length, ...item }
    all[date] = [...all[date], newItem]
    save(all)
    return newItem
  }

  const updateSchedule = (date, id, data) => {
    const all = getAll()
    if (!all[date]) return
    all[date] = all[date].map(item => item.id === id ? { ...item, ...data } : item)
    save(all)
  }

  const deleteSchedule = (date, id) => {
    const all = getAll()
    if (!all[date]) return
    all[date] = all[date].filter(item => item.id !== id)
      .map((item, i) => ({ ...item, order: i }))
    save(all)
  }

  const reorderSchedules = (date, newItems) => {
    const all = getAll()
    all[date] = newItems.map((item, i) => ({ ...item, order: i }))
    save(all)
  }

  return { getAll, getForDay, addSchedule, updateSchedule, deleteSchedule, reorderSchedules }
}
