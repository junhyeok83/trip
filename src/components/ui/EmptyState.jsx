export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      {Icon && (
        <div className="p-5 rounded-full bg-[#1a1a2e] border border-[#2d2d4a]">
          <Icon size={40} className="text-[#6c63ff]" />
        </div>
      )}
      <div>
        <h3 className="text-lg font-semibold text-[#e2e8f0]">{title}</h3>
        {description && <p className="text-sm text-[#94a3b8] mt-1">{description}</p>}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
