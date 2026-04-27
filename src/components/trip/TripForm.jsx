import { useState } from 'react'
import { Input, Textarea } from '../ui/Input'
import Button from '../ui/Button'
import { COVER_COLORS } from '../../utils/constants'
import { isValidDateRange } from '../../utils/dateUtils'

const defaultForm = {
  title: '',
  destination: '',
  startDate: '',
  endDate: '',
  description: '',
  coverColor: COVER_COLORS[0],
}

export default function TripForm({ initialData, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({ ...defaultForm, ...initialData })
  const [errors, setErrors] = useState({})

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = '제목을 입력해주세요.'
    if (!form.destination.trim()) errs.destination = '목적지를 입력해주세요.'
    if (!form.startDate) errs.startDate = '출발일을 선택해주세요.'
    if (!form.endDate) errs.endDate = '도착일을 선택해주세요.'
    if (form.startDate && form.endDate && !isValidDateRange(form.startDate, form.endDate)) {
      errs.endDate = '도착일은 출발일 이후여야 합니다.'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label="여행 제목"
        placeholder="예: 제주도 봄 여행"
        value={form.title}
        onChange={e => set('title', e.target.value)}
        error={errors.title}
      />

      <Input
        label="목적지"
        placeholder="예: 제주도, 대한민국"
        value={form.destination}
        onChange={e => set('destination', e.target.value)}
        error={errors.destination}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="출발일"
          type="date"
          value={form.startDate}
          onChange={e => set('startDate', e.target.value)}
          error={errors.startDate}
        />
        <Input
          label="도착일"
          type="date"
          value={form.endDate}
          min={form.startDate}
          onChange={e => set('endDate', e.target.value)}
          error={errors.endDate}
        />
      </div>

      <Textarea
        label="설명 (선택)"
        placeholder="여행에 대한 간단한 메모를 남겨보세요."
        value={form.description}
        onChange={e => set('description', e.target.value)}
        rows={3}
      />

      <div>
        <label className="text-sm font-medium text-[#94a3b8] block mb-2">테마 색상</label>
        <div className="flex gap-2 flex-wrap">
          {COVER_COLORS.map(color => (
            <button
              key={color}
              type="button"
              onClick={() => set('coverColor', color)}
              className="w-8 h-8 rounded-full transition-transform hover:scale-110"
              style={{
                backgroundColor: color,
                outline: form.coverColor === color ? `3px solid ${color}` : 'none',
                outlineOffset: '2px',
              }}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? '저장 중...' : initialData?.id ? '수정하기' : '여행 만들기'}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            취소
          </Button>
        )}
      </div>
    </form>
  )
}
