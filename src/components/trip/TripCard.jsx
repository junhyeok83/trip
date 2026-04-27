import { Link } from 'react-router'
import { MapPin, Calendar, Trash2, Edit2 } from 'lucide-react'
import { formatDate, getDaysBetween } from '../../utils/dateUtils'

export default function TripCard({ trip, onDelete }) {
  const days = getDaysBetween(trip.startDate, trip.endDate)
  const coverColor = trip.coverColor || '#6c63ff'

  return (
    <div className="group relative bg-[#1a1a2e] border border-[#2d2d4a] rounded-xl overflow-hidden hover:border-[#6c63ff] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#6c63ff22]">
      {/* Color bar */}
      <div className="h-2" style={{ backgroundColor: coverColor }} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-semibold text-[#e2e8f0] text-lg leading-tight line-clamp-1">
            {trip.title}
          </h3>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <Link
              to={`/trips/${trip.id}/edit`}
              onClick={e => e.stopPropagation()}
              className="p-1.5 rounded-lg text-[#94a3b8] hover:text-[#6c63ff] hover:bg-[#252542] transition-colors"
            >
              <Edit2 size={14} />
            </Link>
            <button
              onClick={(e) => { e.preventDefault(); onDelete(trip.id) }}
              className="p-1.5 rounded-lg text-[#94a3b8] hover:text-[#f87171] hover:bg-[#252542] transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[#94a3b8] text-sm mb-2">
          <MapPin size={13} className="shrink-0" style={{ color: coverColor }} />
          <span className="truncate">{trip.destination}</span>
        </div>

        <div className="flex items-center gap-1.5 text-[#94a3b8] text-sm mb-3">
          <Calendar size={13} className="shrink-0" style={{ color: coverColor }} />
          <span>{formatDate(trip.startDate)} ~ {formatDate(trip.endDate)}</span>
        </div>

        {trip.description && (
          <p className="text-sm text-[#94a3b8] line-clamp-2 mb-4">{trip.description}</p>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs px-2 py-1 rounded-md bg-[#252542] text-[#94a3b8]">
            {days}일 여행
          </span>
          <Link
            to={`/trips/${trip.id}`}
            className="text-xs font-medium transition-colors"
            style={{ color: coverColor }}
          >
            일정 보기 →
          </Link>
        </div>
      </div>
    </div>
  )
}
