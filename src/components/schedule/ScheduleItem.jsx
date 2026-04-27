import { Clock, MapPin, FileText, GripVertical, Edit2, Trash2 } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

export default function ScheduleItem({ item, onEdit, onDelete, coverColor }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group flex gap-3 bg-[#1a1a2e] border border-[#2d2d4a] rounded-xl p-4 hover:border-[#6c63ff]/50 transition-all"
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="mt-1 text-[#4a5568] hover:text-[#94a3b8] cursor-grab active:cursor-grabbing shrink-0 touch-none"
      >
        <GripVertical size={16} />
      </button>

      {/* Time indicator */}
      <div className="flex flex-col items-center gap-1 shrink-0 min-w-[50px]">
        <div className="w-2 h-2 rounded-full mt-1.5" style={{ backgroundColor: coverColor || '#6c63ff' }} />
        {item.time && (
          <span className="text-xs text-[#94a3b8] font-medium">{item.time}</span>
        )}
        {item.endTime && (
          <span className="text-xs text-[#4a5568]">{item.endTime}</span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-medium text-[#e2e8f0] leading-snug">{item.activity}</h4>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button
              onClick={() => onEdit(item)}
              className="p-1 rounded text-[#94a3b8] hover:text-[#6c63ff] hover:bg-[#252542] transition-colors"
            >
              <Edit2 size={13} />
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="p-1 rounded text-[#94a3b8] hover:text-[#f87171] hover:bg-[#252542] transition-colors"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>

        {item.place && (
          <div className="flex items-center gap-1.5 mt-1.5">
            <MapPin size={12} className="text-[#6c63ff] shrink-0" />
            <span className="text-sm text-[#94a3b8] truncate">{item.place}</span>
          </div>
        )}

        {item.notes && (
          <div className="flex items-start gap-1.5 mt-1.5">
            <FileText size={12} className="text-[#94a3b8] shrink-0 mt-0.5" />
            <span className="text-sm text-[#94a3b8]">{item.notes}</span>
          </div>
        )}
      </div>
    </div>
  )
}
