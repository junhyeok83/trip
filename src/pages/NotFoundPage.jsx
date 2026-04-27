import { Link } from 'react-router'
import { Plane } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
      <div className="p-6 rounded-full bg-[#1a1a2e] border border-[#2d2d4a]">
        <Plane size={48} className="text-[#6c63ff]" />
      </div>
      <div>
        <h1 className="text-5xl font-bold text-[#6c63ff] mb-2">404</h1>
        <h2 className="text-xl font-semibold text-[#e2e8f0]">페이지를 찾을 수 없습니다</h2>
        <p className="text-[#94a3b8] mt-2">요청하신 페이지가 존재하지 않습니다.</p>
      </div>
      <Link
        to="/"
        className="px-6 py-3 rounded-lg bg-[#6c63ff] hover:bg-[#5a52e0] text-white font-medium transition-colors"
      >
        홈으로 돌아가기
      </Link>
    </div>
  )
}
