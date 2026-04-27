import { formatKoreanDate } from '../../utils/dateUtils'

export default function DayTabs({ dates, activeDate, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
      {dates.map((date, idx) => (
        <button
          key={date}
          onClick={() => onSelect(date)}
          className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeDate === date
              ? 'bg-[#6c63ff] text-white'
              : 'bg-[#1a1a2e] text-[#94a3b8] hover:bg-[#252542] hover:text-[#e2e8f0] border border-[#2d2d4a]'
          }`}
        >
          <span className="text-xs opacity-70 block">Day {idx + 1}</span>
          {formatKoreanDate(date)}
        </button>
      ))}
    </div>
  )
}
