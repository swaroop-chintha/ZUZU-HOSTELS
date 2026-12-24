import { motion } from 'motion/react'
import { ArrowUpRight, BedDouble, DoorOpen, Image as ImageIcon, Users } from 'lucide-react'
import type { RoomType } from '../data/hostels'

interface RoomCardProps {
  room: RoomType
  index: number
  showMedia?: boolean
  bookHref?: string
}

export default function RoomCard({
  room,
  index,
  showMedia = false,
  bookHref = '#booking',
}: RoomCardProps) {
  const isDorm = room.category === 'dormitory'

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
      className="group bg-white/85 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.75rem] overflow-hidden flex flex-col justify-between hover:bg-white transition-all hover:-translate-y-1"
    >
      {showMedia && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e7e9ee]">
          {room.image ? (
            <img
              src={room.image}
              alt={room.imageAlt ?? room.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 px-6 text-center border-b border-dashed border-[rgba(30,50,90,0.18)]">
              <div className="w-11 h-11 rounded-full bg-[rgba(30,50,90,0.07)] flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-[rgba(30,50,90,0.6)]" />
              </div>
              <span className="text-xs text-[#5E6470]">
                Economy room photo coming soon
              </span>
            </div>
          )}

          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] uppercase tracking-wider text-[rgba(30,50,90,0.9)]">
            {isDorm ? 'Dormitory' : 'Private Room'}
          </span>
        </div>
      )}

      <div className="p-6 md:p-7 flex flex-col flex-1 justify-between gap-5">
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              {!showMedia && (
                <span className="text-[11px] uppercase tracking-wider text-[rgba(30,50,90,0.6)] font-normal">
                  {isDorm ? 'Dormitory' : 'Private Room'}
                </span>
              )}
              <h3 className="text-xl md:text-2xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight leading-snug">
                {room.name}
              </h3>
            </div>
            <div className="w-10 h-10 rounded-full bg-[rgba(30,50,90,0.06)] border border-[rgba(30,50,90,0.1)] flex items-center justify-center shrink-0">
              {isDorm ? (
                <Users className="w-4 h-4 text-[rgba(30,50,90,0.85)]" />
              ) : (
                <BedDouble className="w-4 h-4 text-[rgba(30,50,90,0.85)]" />
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {typeof room.beds === 'number' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f0f0f0] text-xs md:text-sm text-[rgba(30,50,90,0.85)]">
                <Users className="w-3.5 h-3.5 text-[rgba(30,50,90,0.65)]" />
                {room.beds} {room.beds === 1 ? 'bed' : 'beds'}
              </span>
            )}
            {typeof room.roomCount === 'number' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f0f0f0] text-xs md:text-sm text-[rgba(30,50,90,0.85)]">
                <DoorOpen className="w-3.5 h-3.5 text-[rgba(30,50,90,0.65)]" />
                {room.roomCount} {room.roomCount === 1 ? 'room' : 'rooms'}
              </span>
            )}
            {room.bedType && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f0f0f0] text-xs md:text-sm text-[rgba(30,50,90,0.85)]">
                <BedDouble className="w-3.5 h-3.5 text-[rgba(30,50,90,0.65)]" />
                {room.bedType}
              </span>
            )}
          </div>
        </div>

        {(room.priceRange || showMedia) && (
          <div className="pt-4 border-t border-[rgba(30,50,90,0.08)] flex flex-wrap items-end justify-between gap-4">
            {room.priceRange ? (
              <span className="text-2xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
                {room.priceRange}
              </span>
            ) : (
              <span className="text-xs text-[#5E6470]">Pricing to be updated</span>
            )}

            <a
              href={bookHref}
              className="inline-flex items-center gap-2 bg-[rgba(30,50,90,0.9)] text-white rounded-full pl-4 pr-1.5 py-1.5 text-xs md:text-sm hover:bg-[rgba(30,50,90,1)] transition-colors"
            >
              <span>Book</span>
              <span className="bg-white/20 p-1 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        )}
      </div>
    </motion.article>
  )
}
