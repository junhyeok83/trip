import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import { Input, Textarea } from '../ui/Input'
import Button from '../ui/Button'
import PlaceSearch from '../map/PlaceSearch'

const defaultItem = { time: '', endTime: '', place: '', activity: '', notes: '', lat: null, lng: null }

export default function ScheduleForm({ isOpen, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState({ ...defaultItem })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isOpen) {
      setForm(initialData ? { ...defaultItem, ...initialData } : { ...defaultItem })
      setErrors({})
    }
  }, [isOpen, initialData])

  const set = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const handlePlaceSelect = (place) => {
    setForm(prev => ({ ...prev, place: place.displayName, lat: place.lat, lng: place.lng }))
  }

  const validate = () => {
    const errs = {}
    if (!form.activity.trim()) errs.activity = '활동을 입력해주세요.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onSubmit(form)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? '일정 수정' : '일정 추가'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="활동 *"
          placeholder="예: 성산일출봉 등산"
          value={form.activity}
          onChange={e => set('activity', e.target.value)}
          error={errors.activity}
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="시작 시간"
            type="time"
            value={form.time}
            onChange={e => set('time', e.target.value)}
          />
          <Input
            label="종료 시간"
            type="time"
            value={form.endTime}
            onChange={e => set('endTime', e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-[#94a3b8] block mb-1">장소</label>
          <PlaceSearch
            initialValue={form.place}
            onSelect={handlePlaceSelect}
          />
        </div>

        <Textarea
          label="메모"
          placeholder="추가 메모를 입력하세요."
          value={form.notes}
          onChange={e => set('notes', e.target.value)}
          rows={2}
        />

        <div className="flex gap-3 pt-1">
          <Button type="submit" className="flex-1">
            {initialData ? '수정하기' : '추가하기'}
          </Button>
          <Button type="button" variant="secondary" onClick={onClose}>취소</Button>
        </div>
      </form>
    </Modal>
  )
}
