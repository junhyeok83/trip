import { useState, useRef, useEffect } from 'react'
import { Share2, Download, Link, ChevronDown } from 'lucide-react'
import { getItem } from '../../utils/storage'
import { STORAGE_KEYS } from '../../utils/constants'
import { exportTripToJSON, encodeTripToURL, downloadJSON } from '../../utils/shareUtils'
import useTrips from '../../hooks/useTrips'
import { useToast } from '../ui/Toast'

export default function ExportButton({ tripId }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { getTrip } = useTrips()
  const toast = useToast()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const getExportData = () => {
    const trip = getTrip(tripId)
    const allSchedules = getItem(STORAGE_KEYS.SCHEDULES, {})
    const schedules = { [tripId]: allSchedules[tripId] || {} }
    return { trip, schedules }
  }

  const handleDownload = () => {
    const { trip, schedules } = getExportData()
    const json = exportTripToJSON(trip, schedules)
    downloadJSON(`${trip.title}.json`, json)
    toast('JSON 파일이 다운로드되었습니다.', 'success')
    setOpen(false)
  }

  const handleCopyLink = () => {
    const { trip, schedules } = getExportData()
    const encoded = encodeTripToURL(trip, schedules)
    if (encoded.length > 2000) {
      toast('일정이 너무 많아 링크 공유가 불가합니다. JSON 다운로드를 이용하세요.', 'error')
      setOpen(false)
      return
    }
    const url = `${window.location.origin}/share?data=${encoded}`
    navigator.clipboard.writeText(url)
    toast('공유 링크가 클립보드에 복사되었습니다!', 'success')
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#252542] hover:bg-[#2d2d4a] border border-[#2d2d4a] text-[#94a3b8] hover:text-[#e2e8f0] text-sm font-medium transition-colors"
      >
        <Share2 size={14} />
        <span className="hidden sm:block">공유</span>
        <ChevronDown size={12} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-[#1a1a2e] border border-[#2d2d4a] rounded-xl shadow-xl z-50 overflow-hidden">
          <button
            onClick={handleDownload}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#e2e8f0] hover:bg-[#252542] transition-colors"
          >
            <Download size={14} className="text-[#6c63ff]" />
            JSON 다운로드
          </button>
          <button
            onClick={handleCopyLink}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#e2e8f0] hover:bg-[#252542] transition-colors"
          >
            <Link size={14} className="text-[#a78bfa]" />
            링크 복사
          </button>
        </div>
      )}
    </div>
  )
}
