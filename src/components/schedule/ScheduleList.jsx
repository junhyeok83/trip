import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import ScheduleItem from './ScheduleItem'

export default function ScheduleList({ items, onEdit, onDelete, onReorder, coverColor }) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = items.findIndex(i => i.id === active.id)
    const newIndex = items.findIndex(i => i.id === over.id)
    onReorder(arrayMove(items, oldIndex, newIndex))
  }

  if (items.length === 0) {
    return (
      <div className="py-12 text-center text-[#94a3b8] border border-dashed border-[#2d2d4a] rounded-xl">
        <p className="text-sm">이 날의 일정이 없습니다.</p>
        <p className="text-xs mt-1 text-[#4a5568]">+ 일정 추가 버튼을 눌러 일정을 만들어보세요.</p>
      </div>
    )
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3">
          {items.map(item => (
            <ScheduleItem
              key={item.id}
              item={item}
              onEdit={onEdit}
              onDelete={onDelete}
              coverColor={coverColor}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
