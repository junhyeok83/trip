import { Link, useLocation } from 'react-router'
import { Plane, Plus } from 'lucide-react'

export default function Header() {
  const location = useLocation()

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b border-[#2d2d4a]"
      style={{ backgroundColor: 'rgba(15,15,26,0.85)', backdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-lg bg-[#6c63ff] group-hover:bg-[#5a52e0] transition-colors">
            <Plane size={18} className="text-white" />
          </div>
          <span className="font-bold text-[#e2e8f0] text-lg hidden sm:block">여행 플래너</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === '/'
                ? 'bg-[#252542] text-[#e2e8f0]'
                : 'text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#1a1a2e]'
            }`}
          >
            내 여행
          </Link>
          <Link
            to="/trips/new"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-[#6c63ff] hover:bg-[#5a52e0] text-white transition-colors"
          >
            <Plus size={16} />
            <span className="hidden sm:block">새 여행</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
