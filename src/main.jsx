import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'

import Layout from './components/layout/Layout'
import { ToastProvider } from './components/ui/Toast'

import DashboardPage from './pages/DashboardPage'
import TripCreatePage from './pages/TripCreatePage'
import TripDetailPage from './pages/TripDetailPage'
import TripEditPage from './pages/TripEditPage'
import SharedTripPage from './pages/SharedTripPage'
import NotFoundPage from './pages/NotFoundPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/trips/new" element={<TripCreatePage />} />
            <Route path="/trips/:tripId" element={<TripDetailPage />} />
            <Route path="/trips/:tripId/edit" element={<TripEditPage />} />
            <Route path="/share" element={<SharedTripPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  </StrictMode>
)
