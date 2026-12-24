import { Link } from 'react-router-dom'
import ContactUsSection from './ContactUsSection'
import zuzuLogo from '../assets/zuzu-logo.jpg'

export default function Footer() {
  return (
    <div className="bg-[#f0f0f0]">
      <ContactUsSection />

      <footer className="w-full max-w-[1536px] mx-auto px-6 md:px-10 py-10 md:py-12 mt-4 border-t border-[rgba(30,50,90,0.1)]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Link to="/" className="w-fit">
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
            <p className="text-sm text-[#5E6470] max-w-xs">
              Mountain hostels in Shimla &amp; Dharamshala, Himachal Pradesh.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 md:gap-8 text-sm text-[rgb(45,45,45)]"
          >
            <Link to="/" className="hover:opacity-70 transition-opacity">
              Home
            </Link>
            <Link to="/hostels" className="hover:opacity-70 transition-opacity">
              Our Hostels
            </Link>
            <Link to="/about" className="hover:opacity-70 transition-opacity">
              About Us
            </Link>
            <Link
              to="/hostels/shimla"
              className="hover:opacity-70 transition-opacity"
            >
              ZUZU Shimla
            </Link>
            <Link
              to="/hostels/dharamshala"
              className="hover:opacity-70 transition-opacity"
            >
              ZUZU Dharamshala
            </Link>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-[rgba(30,50,90,0.06)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5E6470]">
          <span>
            &copy; {new Date().getFullYear()} ZUZU Hostels. All rights reserved.
          </span>
          <span>Bookings are handled via verified external platforms.</span>
        </div>
      </footer>
    </div>
  )
}
