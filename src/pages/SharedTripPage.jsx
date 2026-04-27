import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router'
import { decodeTripFromURL, importTripFromJSON, exportTripToJSON } from '../utils/shareUtils'
import { getItem, setItem } from '../utils/storage'
import { STORAGE_KEYS } from '../utils/constants'
import { formatDate } from '../utils/dateUtils'
import Button from '../components/ui/Button'
import { useToast } from '../components/ui/Toast'
import { MapPin, Calendar, Download } from 'lucide-react'

export default function SharedTripPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [tripData, setTripData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const data = params.get('data')
    if (!data) { setError('공유 데이터가 없습니다.'); return }
    try {
      const decoded = decodeTripFromURL(data)
      setTripData(decoded)
    } catch {
      setError('공유 링크가 올바르지 않습니다.')
    }
  }, [])

  const handleImport = () => {
    if (!tripData) return
    const json = exportTripToJSON(tripData.trip, tripData.schedules)
    try {
      const { trip, schedules } = importTripFromJSON(json)
      const trips = getItem(STORAGE_KEYS.TRIPS, [])
      setItem(STORAGE_KEYS.TRIPS, [trip, ...trips])
      const allSchedules = getItem(STORAGE_KEYS.SCHEDULES, {})
      Object.assign(allSchedules, schedules)
      setItem(STORAGE_KEYS.SCHEDULES, allSchedules)
      toast('여행을 내 플래너에 저장했습니다!', 'success')
      navigate(`/trips/${trip.id}`)
    } catch (e) {
      toast('가져오기에 실패했습니다.', 'error')
    }
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="text-[#f87171]">{error}</p>
        <Button className="mt-4" onClick={() => navigate('/')}>홈으로</Button>
      </div>
    )
  }

  if (!tripData) {
    return <div className="py-20 text-center text-[#94a3b8]">로딩 중...</div>
  }

  const { trip } = tripData

  return (
    <div className="py-8 max-w-xl mx-auto">
      <div className="bg-[#1a1a2e] border border-[#2d2d4a] rounded-xl overflow-hidden">
        <div className="h-2" style={{ backgroundColor: trip.coverColor || '#6c63ff' }} />
        <div className="p-6">
          <p className="text-xs text-[#94a3b8] mb-2">공유된 여행</p>
          <h1 className="text-2xl font-bold text-[#e2e8f0] mb-3">{trip.title}</h1>

          <div className="flex flex-col gap-2 mb-4">
            <div className="flex items-center gap-2 text-[#94a3b8] text-sm">
              <MapPin size={14} className="text-[#6c63ff]" />
              {trip.destination}
            </div>
            <div className="flex items-center gap-2 text-[#94a3b8] text-sm">
              <Calendar size={14} className="text-[#6c63ff]" />
              {formatDate(trip.startDate)} ~ {formatDate(trip.endDate)}
            </div>
          </div>

          {trip.description && (
            <p className="text-sm text-[#94a3b8] mb-5">{trip.description}</p>
          )}

          <Button onClick={handleImport} className="w-full">
            <Download size={16} />
            내 플래너에 저장하기
          </Button>
        </div>
      </div>
    </div>
  )
}
