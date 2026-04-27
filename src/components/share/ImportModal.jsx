import { useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { importTripFromJSON } from '../../utils/shareUtils'
import { getItem, setItem } from '../../utils/storage'
import { STORAGE_KEYS } from '../../utils/constants'
import { useToast } from '../ui/Toast'
import { useNavigate } from 'react-router'

export default function ImportModal({ isOpen, onClose }) {
  const [json, setJson] = useState('')
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(null)
  const toast = useToast()
  const navigate = useNavigate()

  const handleParse = () => {
    try {
      const { trip } = importTripFromJSON(json)
      setPreview(trip)
      setError('')
    } catch (e) {
      setError('올바르지 않은 JSON 형식입니다: ' + e.message)
      setPreview(null)
    }
  }

  const handleImport = () => {
    try {
      const { trip, schedules } = importTripFromJSON(json)
      const trips = getItem(STORAGE_KEYS.TRIPS, [])
      setItem(STORAGE_KEYS.TRIPS, [trip, ...trips])
      const allSchedules = getItem(STORAGE_KEYS.SCHEDULES, {})
      Object.assign(allSchedules, schedules)
      setItem(STORAGE_KEYS.SCHEDULES, allSchedules)
      toast('여행을 성공적으로 가져왔습니다!', 'success')
      onClose()
      navigate(`/trips/${trip.id}`)
    } catch (e) {
      setError('가져오기에 실패했습니다: ' + e.message)
    }
  }

  const handleClose = () => {
    setJson('')
    setError('')
    setPreview(null)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="여행 가져오기">
      <div className="flex flex-col gap-4">
        <p className="text-sm text-[#94a3b8]">
          내보낸 JSON 파일의 내용을 붙여넣기 하세요.
        </p>
        <textarea
          className="w-full h-40 bg-[#0f0f1a] border border-[#2d2d4a] rounded-lg px-3 py-2 text-[#e2e8f0] text-sm font-mono focus:outline-none focus:border-[#6c63ff] resize-none"
          placeholder='{"trip": {...}, "schedules": {...}}'
          value={json}
          onChange={e => { setJson(e.target.value); setPreview(null); setError('') }}
        />

        {error && <p className="text-xs text-[#f87171]">{error}</p>}

        {preview && (
          <div className="p-3 bg-[#252542] rounded-lg border border-[#2d2d4a]">
            <p className="text-sm font-medium text-[#e2e8f0]">{preview.title}</p>
            <p className="text-xs text-[#94a3b8] mt-0.5">{preview.destination}</p>
          </div>
        )}

        <div className="flex gap-3">
          {!preview ? (
            <Button onClick={handleParse} disabled={!json.trim()} className="flex-1">
              미리보기
            </Button>
          ) : (
            <Button onClick={handleImport} className="flex-1">
              가져오기
            </Button>
          )}
          <Button variant="secondary" onClick={handleClose}>취소</Button>
        </div>
      </div>
    </Modal>
  )
}
