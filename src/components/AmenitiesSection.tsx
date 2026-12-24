import { motion } from 'motion/react'
import {
  Bath,
  BedDouble,
  BookOpen,
  Briefcase,
  Droplets,
  Flame,
  Gamepad2,
  GlassWater,
  Lock,
  Plug,
  Sofa,
  Wifi,
} from 'lucide-react'
import type { AmenityIcon, AmenityItem } from '../data/hostels'

interface AmenitiesSectionProps {
  branchName: string
  amenities?: AmenityItem[]
}

function getAmenityIcon(icon: AmenityIcon) {
  switch (icon) {
    case 'wifi':
      return Wifi
    case 'hotWater':
      return Droplets
    case 'toiletries':
      return Bath
    case 'charging':
      return Plug
    case 'lockers':
      return Lock
    case 'linen':
      return BedDouble
    case 'heater':
      return Flame
    case 'luggage':
      return Briefcase
    case 'water':
      return GlassWater
    case 'games':
      return Gamepad2
    case 'books':
      return BookOpen
    case 'lounge':
    default:
      return Sofa
  }
}

export default function AmenitiesSection({
  branchName,
  amenities,
}: AmenitiesSectionProps) {
  const verifiedAmenities = (amenities ?? []).filter((item) => item.verified)
  const hasChargeable = verifiedAmenities.some((item) => item.chargeable)

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col gap-5 py-2"
    >
      <div className="flex flex-col gap-1">
        <span className="text-[11px] uppercase tracking-[0.14em] text-[rgba(30,50,90,0.6)]">
          AMENITIES
        </span>
        <h2 className="text-2xl md:text-3xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
          Made for a Comfortable Stay
        </h2>
        <p className="text-xs md:text-sm text-[#5E6470]">
          Little comforts for your mountain getaway.
        </p>
      </div>

      {verifiedAmenities.length > 0 ? (
        <div className="flex flex-col gap-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {verifiedAmenities.map((amenity) => {
              const Icon = getAmenityIcon(amenity.icon)
              return (
                <div
                  key={amenity.id}
                  className="bg-white/75 border border-[rgba(30,50,90,0.07)] rounded-[1rem] px-3.5 py-3 flex items-center gap-3 hover:bg-white hover:border-[rgba(30,50,90,0.14)] transition-colors"
                >
                  <Icon className="w-4 h-4 text-[rgba(30,50,90,0.85)] shrink-0" />
                  <span className="text-xs md:text-sm font-normal text-[rgba(30,50,90,0.92)] leading-snug">
                    {amenity.label}
                  </span>
                </div>
              )
            })}
          </div>
          {hasChargeable && (
            <p className="text-[11px] text-[#5E6470]">
              *Additional charges apply for Room Heater.
            </p>
          )}
        </div>
      ) : (
        <p className="text-sm text-[#5E6470]">
          Verified amenities for {branchName} will be listed here once confirmed.
        </p>
      )}
    </motion.section>
  )
}
