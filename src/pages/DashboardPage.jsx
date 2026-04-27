import { useState } from 'react'
import { Link } from 'react-router'
import { Map, Plus, Trash2 } from 'lucide-react'
import useTrips from '../hooks/useTrips'
import TripList from '../components/trip/TripList'
import EmptyState from '../components/ui/EmptyState'
import Modal from '../components/ui/Modal'
import Button from '../components/ui/Button'
import { useToast } from '../components/ui/Toast'

export default function DashboardPage() {
  const { trips, deleteTrip } = useTrips()
  const [deleteId, setDeleteId] = useState(null)
  const toast = useToast()

  const handleDelete = (id) => setDeleteId(id)

  const confirmDelete = () => {
    deleteTrip(deleteId)
    setDeleteId(null)
    toast('여행이 삭제되었습니다.', 'info')
  }

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#e2e8f0]">내 여행</h1>
          <p className="text-[#94a3b8] text-sm mt-1">
            {trips.length > 0 ? `총 ${trips.length}개의 여행` : '새로운 여행을 계획해보세요!'}
          </p>
        </div>
        <Link
          to="/trips/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6c63ff] hover:bg-[#5a52e0] text-white text-sm font-medium transition-colors"
        >
          <Plus size={16} />
          새 여행
        </Link>
      </div>

      {trips.length === 0 ? (
        <EmptyState
          icon={Map}
          title="아직 여행이 없습니다"
          description="첫 번째 여행 계획을 세워보세요!"
          action={
            <Link
              to="/trips/new"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6c63ff] hover:bg-[#5a52e0] text-white font-medium transition-colors"
            >
              <Plus size={16} />
              여행 만들기
            </Link>
          }
        />
      ) : (
        <TripList trips={trips} onDelete={handleDelete} />
      )}

      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="여행 삭제"
        size="sm"
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3 p-4 rounded-lg bg-[#252542] border border-[#f87171]/30">
            <Trash2 size={20} className="text-[#f87171] shrink-0" />
            <p className="text-sm text-[#e2e8f0]">
              이 여행과 모든 일정이 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="danger" onClick={confirmDelete} className="flex-1">삭제하기</Button>
            <Button variant="secondary" onClick={() => setDeleteId(null)}>취소</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
