import { lazy, Suspense, useEffect } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Home from './pages/Home'

const Hostels = lazy(() => import('./pages/Hostels'))
const BranchDetails = lazy(() => import('./pages/BranchDetails'))
const About = lazy(() => import('./pages/About'))

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-screen bg-[#f0f0f0] flex items-center justify-center"
    >
      <div className="w-7 h-7 rounded-full border-2 border-[#263C60]/20 border-t-[#263C60] animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hostels" element={<Hostels />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/hostels/shimla"
              element={<BranchDetails branchSlug="shimla" />}
            />
            <Route
              path="/hostels/dharamshala"
              element={<BranchDetails branchSlug="dharamshala" />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  )
}
