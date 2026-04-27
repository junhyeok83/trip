import { useNavigate, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import useTrips from '../hooks/useTrips'
import TripForm from '../components/trip/TripForm'
import { useToast } from '../components/ui/Toast'

export default function TripEditPage() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const { getTrip, updateTrip } = useTrips()
  const toast = useToast()
  const trip = getTrip(tripId)

  if (!trip) {
    return (
      <div className="py-20 text-center text-[#94a3b8]">
        여행을 찾을 수 없습니다.
      </div>
    )
  }

  const handleSubmit = (data) => {
    updateTrip(tripId, data)
    toast('여행이 수정되었습니다!', 'success')
    navigate(`/trips/${tripId}`)
  }

  return (
    <div className="py-8 max-w-xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[#94a3b8] hover:text-[#e2e8f0] mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        뒤로
      </button>

      <div className="bg-[#1a1a2e] border border-[#2d2d4a] rounded-xl p-6">
        <h1 className="text-xl font-bold text-[#e2e8f0] mb-6">여행 수정</h1>
        <TripForm
          initialData={trip}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/trips/${tripId}`)}
        />
      </div>
    </div>
  )
}
