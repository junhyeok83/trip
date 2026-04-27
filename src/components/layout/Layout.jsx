import { Outlet } from 'react-router'
import Header from './Header'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0f0f1a]">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12">
        <Outlet />
      </main>
    </div>
  )
}
