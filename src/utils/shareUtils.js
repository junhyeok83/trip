import { v4 as uuidv4 } from 'uuid'

export function exportTripToJSON(trip, schedules) {
  return JSON.stringify({ trip, schedules }, null, 2)
}

export function importTripFromJSON(jsonString) {
  const data = JSON.parse(jsonString)
  if (!data.trip || !data.trip.title) throw new Error('올바르지 않은 형식입니다.')
  const newId = uuidv4()
  const newTrip = { ...data.trip, id: newId, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  const newSchedules = {}
  if (data.schedules) {
    for (const [, days] of Object.entries(data.schedules)) {
      for (const [date, items] of Object.entries(days)) {
        if (!newSchedules[newId]) newSchedules[newId] = {}
        newSchedules[newId][date] = items.map(item => ({ ...item, id: uuidv4() }))
      }
    }
  }
  return { trip: newTrip, schedules: newSchedules }
}

export function encodeTripToURL(trip, schedules) {
  const json = JSON.stringify({ trip, schedules })
  const encoded = btoa(unescape(encodeURIComponent(json)))
  return encoded
}

export function decodeTripFromURL(encoded) {
  const json = decodeURIComponent(escape(atob(encoded)))
  return JSON.parse(json)
}

export function downloadJSON(filename, content) {
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
