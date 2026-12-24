import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { BookingPlatformLink } from '../data/hostels'

interface BookingPlatformsProps {
  branchName: string
  subtitle?: string
  bookingLinks: BookingPlatformLink[]
}

export default function BookingPlatforms({
  branchName,
  subtitle,
  bookingLinks,
}: BookingPlatformsProps) {
  const activeBookingLinks = bookingLinks.filter((item) => Boolean(item.url))

  return (
    <motion.section
      id="booking"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="scroll-mt-10 bg-[rgba(30,50,90,0.94)] text-white rounded-[2rem] md:rounded-[2.75rem] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
    >
      <div className="flex flex-col gap-2 max-w-xl">
        <span className="text-xs uppercase tracking-widest text-white/70">
          Booking Platforms
        </span>
        <h2 className="text-3xl md:text-4xl font-normal tracking-tight">
          Book Your Stay
        </h2>
        <p className="text-sm md:text-base text-white/80 leading-relaxed">
          {subtitle ??
            `Choose your preferred booking platform and reserve your stay at ${branchName}.`}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {activeBookingLinks.length > 0
          ? activeBookingLinks.map((booking) => (
              <a
                key={booking.platform}
                href={booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 rounded-full pl-6 pr-2 py-2.5 text-sm font-normal transition-all hover:scale-[1.02] active:scale-[0.98] ${
                  booking.platform === 'Booking.com'
                    ? 'bg-white text-[#003580] hover:bg-white/95'
                    : 'bg-white/15 text-white border border-white/25 hover:bg-white/25'
                }`}
              >
                <span>{booking.label}</span>
                <span
                  className={`p-1.5 rounded-full flex items-center justify-center ${
                    booking.platform === 'Booking.com'
                      ? 'bg-[#003580]/10 text-[#003580]'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            ))
          : bookingLinks.map((booking) => (
              <span
                key={booking.platform}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm text-white/75"
              >
                <span>{booking.label}</span>
                <span className="text-[11px] text-white/50">(Coming soon)</span>
              </span>
            ))}
      </div>
    </motion.section>
  )
}
