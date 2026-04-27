import { useState } from 'react'
import { Search } from 'lucide-react'
import TripCard from './TripCard'

export default function TripList({ trips, onDelete }) {
  const [query, setQuery] = useState('')

  const filtered = query
    ? trips.filter(t =>
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        t.destination.toLowerCase().includes(query.toLowerCase())
      )
    : trips

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" />
        <input
          type="text"
          placeholder="여행 제목 또는 목적지 검색..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full bg-[#1a1a2e] border border-[#2d2d4a] rounded-lg pl-9 pr-4 py-2.5 text-[#e2e8f0] placeholder-[#4a5568] focus:outline-none focus:border-[#6c63ff] transition-colors"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-[#94a3b8] py-8">
          {query ? '검색 결과가 없습니다.' : '여행이 없습니다.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(trip => (
            <TripCard key={trip.id} trip={trip} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
