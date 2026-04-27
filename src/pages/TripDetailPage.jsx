import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { ArrowLeft, Plus, Edit2, Map, List, Share2 } from 'lucide-react'
import useTrips from '../hooks/useTrips'
import useSchedules from '../hooks/useSchedules'
import DayTabs from '../components/schedule/DayTabs'
import ScheduleList from '../components/schedule/ScheduleList'
import ScheduleForm from '../components/schedule/ScheduleForm'
import ExportButton from '../components/share/ExportButton'
import Button from '../components/ui/Button'
import { generateDateRange, formatDate } from '../utils/dateUtils'
import { useToast } from '../components/ui/Toast'
import { lazy, Suspense } from 'react'

const TripMap = lazy(() => import('../components/map/TripMap'))

export default function TripDetailPage() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const { getTrip, deleteTrip } = useTrips()
  const schedules = useSchedules(tripId)
  const toast = useToast()

  const trip = getTrip(tripId)
  const dates = trip ? generateDateRange(trip.startDate, trip.endDate) : []
  const [activeDate, setActiveDate] = useState(dates[0] || '')
  const [showForm, setShowForm] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [view, setView] = useState('schedule') // 'schedule' | 'map'

  if (!trip) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#94a3b8]">여행을 찾을 수 없습니다.</p>
        <Link to="/" className="text-[#6c63ff] hover:underline text-sm mt-2 block">홈으로 돌아가기</Link>
      </div>
    )
  }

  const items = schedules.getForDay(activeDate)
  const coverColor = trip.coverColor || '#6c63ff'

  const handleAddSubmit = (data) => {
    schedules.addSchedule(activeDate, data)
    toast('일정이 추가되었습니다.', 'success')
    setShowForm(false)
  }

  const handleEditSubmit = (data) => {
    schedules.updateSchedule(activeDate, editItem.id, data)
    toast('일정이 수정되었습니다.', 'success')
    setEditItem(null)
  }

  const handleDelete = (id) => {
    schedules.deleteSchedule(activeDate, id)
    toast('일정이 삭제되었습니다.', 'info')
  }

  const handleReorder = (newItems) => {
    schedules.reorderSchedules(activeDate, newItems)
  }

  return (
    <div className="py-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-lg text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#1a1a2e] transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-[#e2e8f0]">{trip.title}</h1>
            <p className="text-sm text-[#94a3b8] mt-0.5">
              {trip.destination} · {formatDate(trip.startDate)} ~ {formatDate(trip.endDate)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <ExportButton tripId={tripId} />
          <Link to={`/trips/${tripId}/edit`}>
            <Button variant="secondary" size="sm">
              <Edit2 size={14} />
              <span className="hidden sm:block">수정</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Day tabs */}
      <DayTabs dates={dates} activeDate={activeDate} onSelect={setActiveDate} />

      {/* View toggle (mobile only) */}
      <div className="flex items-center justify-between mt-5 mb-4 lg:hidden">
        <div className="flex items-center gap-1 bg-[#1a1a2e] border border-[#2d2d4a] rounded-lg p-1">
          <button
            onClick={() => setView('schedule')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-all ${
              view === 'schedule' ? 'bg-[#252542] text-[#e2e8f0]' : 'text-[#94a3b8] hover:text-[#e2e8f0]'
            }`}
          >
            <List size={14} />일정
          </button>
          <button
            onClick={() => setView('map')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition-all ${
              view === 'map' ? 'bg-[#252542] text-[#e2e8f0]' : 'text-[#94a3b8] hover:text-[#e2e8f0]'
            }`}
          >
            <Map size={14} />지도
          </button>
        </div>

        <Button size="sm" onClick={() => setShowForm(true)}>
          <Plus size={14} />
          일정 추가
        </Button>
      </div>

      {/* Mobile: tab-based view */}
      <div className="lg:hidden">
        {view === 'schedule' ? (
          <ScheduleList
            items={items}
            onEdit={(item) => setEditItem(item)}
            onDelete={handleDelete}
            onReorder={handleReorder}
            coverColor={coverColor}
          />
        ) : (
          <div className="h-[450px]">
            <Suspense fallback={
              <div className="h-full bg-[#1a1a2e] rounded-xl border border-[#2d2d4a] flex items-center justify-center text-[#94a3b8]">
                지도 로딩 중...
              </div>
            }>
              <TripMap items={items} coverColor={coverColor} />
            </Suspense>
          </div>
        )}
      </div>

      {/* Desktop: add button */}
      <div className="hidden lg:flex justify-end mb-4">
        <Button size="sm" onClick={() => setShowForm(true)}>
          <Plus size={14} />
          일정 추가
        </Button>
      </div>

      {/* Desktop: side-by-side split view */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-6">
        <div>
          <ScheduleList
            items={items}
            onEdit={(item) => setEditItem(item)}
            onDelete={handleDelete}
            onReorder={handleReorder}
            coverColor={coverColor}
          />
        </div>
        <div className="h-[500px]">
          <Suspense fallback={<div className="h-full bg-[#1a1a2e] rounded-xl border border-[#2d2d4a] flex items-center justify-center text-[#94a3b8]">지도 로딩 중...</div>}>
            <TripMap items={items} coverColor={coverColor} />
          </Suspense>
        </div>
      </div>

      {/* Forms */}
      <ScheduleForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleAddSubmit}
      />
      <ScheduleForm
        isOpen={!!editItem}
        onClose={() => setEditItem(null)}
        onSubmit={handleEditSubmit}
        initialData={editItem}
      />
    </div>
  )
}
