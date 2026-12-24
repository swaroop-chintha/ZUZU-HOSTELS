import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  Expand,
  X,
} from 'lucide-react'

export interface RoomGalleryImage {
  src: string
  alt: string
}

export interface EditorialRoomSectionProps {
  roomNumber: string
  category: string
  title: string
  description: string
  configuration?: string
  roomsAvailable?: number
  priceRange: string
  images: RoomGalleryImage[]
  reverseLayout?: boolean
  bookingHref?: string
}

export default function EditorialRoomSection({
  roomNumber,
  category,
  title,
  description,
  configuration,
  roomsAvailable,
  priceRange,
  images,
  reverseLayout = false,
  bookingHref = '#booking',
}: EditorialRoomSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const totalImages = images.length
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % totalImages)
  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages)

  useEffect(() => {
    if (!lightboxOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false)
      if (event.key === 'ArrowRight' && totalImages > 1) goNext()
      if (event.key === 'ArrowLeft' && totalImages > 1) goPrev()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxOpen, totalImages])

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || totalImages <= 1) return
    const deltaX = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) goNext()
      else goPrev()
    }
    touchStartX.current = null
  }

  const mediaBlock = (
    <div
      className={`lg:col-span-7 relative group overflow-hidden rounded-[1.5rem] bg-[#e5e7ec] border border-[rgba(30,50,90,0.06)] ${
        reverseLayout ? 'lg:order-2' : 'lg:order-1'
      }`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((image, idx) => (
            <button
              key={`${title}-${idx}`}
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`View ${image.alt} full screen`}
              className="w-full h-full shrink-0 cursor-zoom-in block overflow-hidden"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>

        {/* Subtle Expand Hint */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Expand image"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 backdrop-blur-sm text-white/95 hover:bg-black/65 transition-colors flex items-center justify-center cursor-pointer opacity-80 group-hover:opacity-100"
        >
          <Expand className="w-3.5 h-3.5" />
        </button>

        {/* Left / Right Arrows */}
        {totalImages > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[rgba(30,50,90,0.95)] shadow-sm transition-all flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[rgba(30,50,90,0.95)] shadow-sm transition-all flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Position Indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/35 backdrop-blur-sm">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show photo ${idx + 1} of ${totalImages}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-white'
                      : 'w-1.5 bg-white/55 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )

  const infoBlock = (
    <div
      className={`lg:col-span-5 flex flex-col justify-center gap-4 px-1 md:px-2 ${
        reverseLayout ? 'lg:order-1' : 'lg:order-2'
      }`}
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[rgba(30,50,90,0.58)]">
          <span>{roomNumber}</span>
          <span className="w-4 h-px bg-[rgba(30,50,90,0.25)]" />
          <span>{category}</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight leading-tight">
          {title}
        </h3>
      </div>

      <p className="text-sm md:text-[15px] text-[#5E6470] leading-relaxed max-w-md">
        {description}
      </p>

      {(configuration || typeof roomsAvailable === 'number') && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs md:text-sm text-[rgba(30,50,90,0.82)]">
          {configuration && (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-[rgba(30,50,90,0.65)]" />
              {configuration}
            </span>
          )}
          {typeof roomsAvailable === 'number' && (
            <span className="inline-flex items-center gap-1.5">
              <DoorOpen className="w-4 h-4 text-[rgba(30,50,90,0.65)]" />
              {roomsAvailable} {roomsAvailable === 1 ? 'Room' : 'Rooms'} Available
            </span>
          )}
        </div>
      )}

      <div className="pt-3 mt-1 border-t border-[rgba(30,50,90,0.1)] flex flex-wrap items-center justify-between gap-4">
        <span className="text-2xl md:text-[26px] font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
          {priceRange}
        </span>

        <motion.a
          href={bookingHref}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 bg-[rgba(30,50,90,0.92)] text-white rounded-full pl-5 pr-2 py-2 text-xs md:text-sm font-normal hover:bg-[rgba(30,50,90,1)] transition-colors group/btn"
        >
          <span>Book This Room</span>
          <span className="bg-white/20 p-1 rounded-full flex items-center justify-center">
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </span>
        </motion.a>
      </div>
    </div>
  )

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="bg-white/75 backdrop-blur-sm border border-[rgba(30,50,90,0.07)] rounded-[1.75rem] p-4 sm:p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-9 items-center"
      >
        {mediaBlock}
        {infoBlock}
      </motion.article>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && images[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image viewer"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {totalImages > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    goPrev()
                  }}
                  aria-label="Previous photo"
                  className="absolute left-4 md:left-6 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    goNext()
                  }}
                  aria-label="Next photo"
                  className="absolute right-4 md:right-6 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.div
              key={`${title}-lightbox-${activeIndex}`}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center gap-3"
            >
              <img
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                className="max-h-[82vh] w-auto max-w-full object-contain rounded-[1.25rem]"
              />
              <div className="flex items-center gap-3 text-sm text-white/85">
                <span>{title}</span>
                <span className="text-white/45">
                  {activeIndex + 1} / {totalImages}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
