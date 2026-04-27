const variants = {
  primary: 'bg-[#6c63ff] hover:bg-[#5a52e0] text-white',
  secondary: 'bg-[#252542] hover:bg-[#2d2d4a] text-[#e2e8f0] border border-[#2d2d4a]',
  danger: 'bg-[#f87171] hover:bg-[#ef4444] text-white',
  ghost: 'hover:bg-[#252542] text-[#94a3b8] hover:text-[#e2e8f0]',
  outline: 'border border-[#6c63ff] text-[#6c63ff] hover:bg-[#6c63ff] hover:text-white',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
  icon: 'p-2',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg font-medium
        transition-all duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
