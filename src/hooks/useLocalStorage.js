import { useState } from 'react'
import { getItem, setItem } from '../utils/storage'

export default function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => getItem(key, defaultValue))

  const update = (newValue) => {
    const val = typeof newValue === 'function' ? newValue(value) : newValue
    setValue(val)
    setItem(key, val)
  }

  return [value, update]
}
