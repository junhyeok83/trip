import { useState, useEffect, useRef } from 'react'
import { Search, MapPin, Loader } from 'lucide-react'
import { NOMINATIM_URL } from '../../utils/constants'

export default function PlaceSearch({ initialValue = '', onSelect }) {
  const [query, setQuery] = useState(initialValue)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const timer = useRef(null)
  const cache = useRef({})

  useEffect(() => {
    setQuery(initialValue)
  }, [initialValue])

  const search = async (q) => {
    if (!q.trim()) { setResults([]); return }
    if (cache.current[q]) { setResults(cache.current[q]); setOpen(true); return }
    setLoading(true)
    try {
      const res = await fetch(
        `${NOMINATIM_URL}?format=json&q=${encodeURIComponent(q)}&limit=5&accept-language=ko`,
        { headers: { 'Accept-Language': 'ko' } }
      )
      const data = await res.json()
      const mapped = data.map(r => ({
        id: r.place_id,
        displayName: r.display_name.split(',').slice(0, 3).join(', '),
        lat: parseFloat(r.lat),
        lng: parseFloat(r.lon),
      }))
      cache.current[q] = mapped
      setResults(mapped)
      setOpen(true)
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const val = e.target.value
    setQuery(val)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => search(val), 400)
  }

  const handleSelect = (place) => {
    setQuery(place.displayName)
    setResults([])
    setOpen(false)
    onSelect(place)
  }

  return (
    <div className="relative">
      <div className="relative">
        {loading
          ? <Loader size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8] animate-spin" />
          : <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
        }
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => results.length > 0 && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          placeholder="장소 검색..."
          className="w-full bg-[#0f0f1a] border border-[#2d2d4a] rounded-lg pl-8 pr-3 py-2 text-sm text-[#e2e8f0] placeholder-[#4a5568] focus:outline-none focus:border-[#6c63ff] transition-colors"
        />
      </div>

      {open && results.length > 0 && (
        <div className="absolute top-full mt-1 w-full bg-[#1a1a2e] border border-[#2d2d4a] rounded-lg overflow-hidden z-50 shadow-xl">
          {results.map(r => (
            <button
              key={r.id}
              type="button"
              onMouseDown={() => handleSelect(r)}
              className="w-full flex items-start gap-2 px-3 py-2.5 text-left hover:bg-[#252542] transition-colors"
            >
              <MapPin size={13} className="text-[#6c63ff] shrink-0 mt-0.5" />
              <span className="text-sm text-[#e2e8f0] line-clamp-2">{r.displayName}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
