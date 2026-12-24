import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { HostelBranch } from '../data/hostels'

interface BranchCardProps {
  branch: HostelBranch
  index: number
}

export default function BranchCard({ branch, index }: BranchCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 + index * 0.12, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-[1.75rem] md:rounded-[2.5rem] min-h-[440px] sm:min-h-[500px] lg:min-h-[560px] flex flex-col justify-between bg-[#1e325a]"
    >
      <Link
        to={`/hostels/${branch.slug}`}
        className="absolute inset-0 z-20"
        aria-label={`${branch.ctaLabel} — ${branch.location}`}
      />

      {/* Photographic Background */}
      <img
        src={branch.heroImage}
        alt={branch.heroImageAlt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Subtle Dark Gradient Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 pointer-events-none" />

      {/* Top Row: Number & Location */}
      <div className="relative z-10 flex items-center justify-between p-6 md:p-8 text-white">
        <span className="text-sm md:text-base font-normal tracking-widest text-white/90">
          {branch.number}
        </span>
        <div className="flex items-center gap-1.5 text-xs md:text-sm text-white/90">
          <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
          <span>{branch.location}</span>
        </div>
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 p-6 md:p-8 lg:p-10 flex flex-col gap-4 text-white">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-[1.08]">
            {branch.name}
          </h2>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-md font-normal">
            {branch.shortDescription}
          </p>
        </div>

        <div className="pt-2">
          <span className="inline-flex items-center gap-2.5 bg-white text-[rgba(30,50,90,0.95)] rounded-full pl-5 pr-2 py-2 text-sm font-normal transition-colors group-hover:bg-white/95">
            <span>{branch.ctaLabel}</span>
            <span className="bg-[rgba(30,50,90,0.1)] p-1.5 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-[rgba(30,50,90,0.95)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </div>
      </div>
    </motion.article>
  )
}
