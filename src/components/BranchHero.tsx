import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, MapPin } from 'lucide-react'
import Navbar from './Navbar'
import type { HostelBranch } from '../data/hostels'

interface BranchHeroProps {
  branch: HostelBranch
  hasBookingLinks: boolean
}

export default function BranchHero({ branch, hasBookingLinks }: BranchHeroProps) {
  const title = branch.heroHeading ?? branch.branchTitle ?? branch.name
  const location = branch.branchLocation ?? branch.location
  const description = branch.branchDescription ?? branch.shortDescription

  return (
    <div className="w-full max-w-[1536px] mx-auto p-3 md:p-5">
      <section className="relative rounded-[1.5rem] md:rounded-[3rem] overflow-hidden min-h-[540px] md:min-h-[640px] flex flex-col justify-between bg-[#1e325a]">
        <img
          src={branch.branchHeroImage ?? branch.heroImage}
          alt={branch.branchHeroImageAlt ?? branch.heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-white/25 z-0 pointer-events-none" />

        <div className="relative z-10">
          <Navbar />
        </div>

        <div className="relative z-10 px-6 md:px-12 pb-10 md:pb-14 pt-16 max-w-4xl text-white">
          <Link
            to="/hostels"
            className="inline-flex items-center gap-2 text-xs md:text-sm text-white/90 hover:text-white transition-colors mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Destinations</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-2 text-xs md:text-sm text-white/90">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>
                {branch.heroHeading
                  ? `${branch.branchTitle ?? branch.name} · ${location}`
                  : location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-normal tracking-tight leading-[1.04]">
              {title}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-2xl font-normal">
              {description}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="#rooms"
                className="inline-flex items-center gap-2.5 bg-white text-[rgba(30,50,90,0.95)] rounded-full pl-5 pr-2 py-2 text-sm font-normal hover:bg-white/95 transition-colors group"
              >
                <span>Explore Rooms</span>
                <span className="bg-[rgba(30,50,90,0.1)] p-1.5 rounded-full flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-[rgba(30,50,90,0.95)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>

              {hasBookingLinks && (
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2.5 bg-[rgba(30,50,90,0.85)] backdrop-blur-md text-white border border-white/20 rounded-full pl-5 pr-2 py-2 text-sm font-normal hover:bg-[rgba(30,50,90,1)] transition-colors group"
                >
                  <span>Book Your Stay</span>
                  <span className="bg-white/20 p-1.5 rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
