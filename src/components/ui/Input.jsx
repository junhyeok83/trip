const baseClass = `
  w-full bg-[#0f0f1a] border border-[#2d2d4a] rounded-lg px-3 py-2
  text-[#e2e8f0] placeholder-[#4a5568]
  focus:outline-none focus:border-[#6c63ff] focus:ring-1 focus:ring-[#6c63ff]
  transition-colors
`

export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium text-[#94a3b8]">{label}</label>}
      <input className={`${baseClass} ${className}`} {...props} />
      {error && <p className="text-xs text-[#f87171]">{error}</p>}
    </div>
  )
}

export function Textarea({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium text-[#94a3b8]">{label}</label>}
      <textarea className={`${baseClass} resize-none ${className}`} {...props} />
      {error && <p className="text-xs text-[#f87171]">{error}</p>}
    </div>
  )
}

export default Input
