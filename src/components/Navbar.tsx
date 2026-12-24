import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight, Menu, X } from 'lucide-react'
import zuzuLogo from '../assets/zuzu-logo.jpg'

interface NavItem {
  label: string
  to?: string
  hasDropdown?: boolean
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Our Hostels', to: '/hostels', hasDropdown: true },
  { label: 'Experiences', hasDropdown: true },
  { label: 'About Us', to: '/about' },
]

const mobileLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Hostels', to: '/hostels' },
  { label: 'ZUZU Shimla', to: '/hostels/shimla', indent: true },
  { label: 'ZUZU Dharamshala', to: '/hostels/dharamshala', indent: true },
  { label: 'About Us', to: '/about' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <nav
      aria-label="Main navigation"
      className="flex items-center justify-between py-5 md:py-6 px-5 md:px-10 w-full relative z-30"
    >
      {/* Left Side — Logo (desktop keeps flex-1 for centered nav) */}
      <div className="flex-1 flex items-center">
        <Link
          to="/"
          className="md:hidden flex items-center shrink-0"
          aria-label="ZUZU Hostels Home"
        >
          <div className="h-9 w-24 rounded-full bg-black overflow-hidden flex items-center justify-center">
            <img
              src={zuzuLogo}
              alt="ZUZU Hostels"
              width={96}
              height={36}
              className="w-full h-full object-cover scale-110"
            />
          </div>
        </Link>
        <Link
          to="/"
          className="hidden md:flex items-center shrink-0"
          aria-label="ZUZU Hostels Home"
        >
          <div className="h-10 w-28 rounded-full bg-black/95 overflow-hidden flex items-center justify-center border border-white/20">
            <img
              src={zuzuLogo}
              alt="ZUZU Hostels"
              width={112}
              height={40}
              className="w-full h-full object-cover scale-110"
            />
          </div>
        </Link>
      </div>

      {/* Desktop Center Menu */}
      <ul className="hidden md:flex items-center gap-8 text-[rgb(45,45,45)] font-normal text-sm">
        {navItems.map((item) => (
          <li key={item.label} className="group">
            {item.to ? (
              <Link
                to={item.to}
                className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1"
              >
                {item.label}
                {item.hasDropdown && (
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </Link>
            ) : (
              <span className="cursor-default opacity-80 flex items-center gap-1">
                {item.label}
                {item.hasDropdown && <ChevronRight className="w-4 h-4" />}
              </span>
            )}
          </li>
        ))}
      </ul>

      {/* Desktop Right Spacer (keeps center menu centered) */}
      <div className="flex-1 hidden md:block" />

      {/* Mobile Menu Toggle */}
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-menu"
        className="md:hidden w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-[rgba(30,50,90,0.12)] flex items-center justify-center text-[rgba(30,50,90,0.95)] cursor-pointer shrink-0"
      >
        {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/35 backdrop-blur-[2px] md:hidden z-40"
            />
            <motion.div
              id="mobile-nav-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed top-20 left-4 right-4 bg-white/95 backdrop-blur-xl border border-[rgba(30,50,90,0.1)] rounded-[1.5rem] p-4 shadow-lg md:hidden z-50 flex flex-col gap-1"
            >
              {mobileLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-[0.9rem] py-3 px-4 text-sm transition-colors ${
                    pathname === link.to
                      ? 'bg-[#263C60] text-white'
                      : 'text-[#263C60] hover:bg-[#f0f0f0]'
                  } ${link.indent ? 'pl-8 text-[13px]' : ''}`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </Link>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
}
