import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  X,
} from 'lucide-react'
import type { GalleryItem } from '../data/hostels'

interface HostelGalleryProps {
  heading: string
  subtitle?: string
  items: GalleryItem[]
}

export default function HostelGallery({
  heading,
  subtitle,
  items,
}: HostelGalleryProps) {
  const realPhotos = items.filter((item) => Boolean(item.image))
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % realPhotos.length,
        )
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + realPhotos.length) % realPhotos.length,
        )
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, realPhotos.length])

  const openPhotoById = (id: string) => {
    const idx = realPhotos.findIndex((photo) => photo.id === id)
    if (idx !== -1) setActiveIndex(idx)
  }

  const hasPhotos = realPhotos.length > 0
  const primaryItem = items[0]
  const secondaryItems = items.slice(1)

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
            {heading}
          </h2>
        </div>
        {subtitle && (
          <span className="text-xs md:text-sm text-[#5E6470]">{subtitle}</span>
        )}
      </div>

      {hasPhotos ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          {/* Large Primary Photograph */}
          {primaryItem && (
            <button
              type="button"
              onClick={() => openPhotoById(primaryItem.id)}
              className="lg:col-span-7 group relative overflow-hidden rounded-[1.75rem] aspect-[16/11] lg:aspect-auto lg:min-h-[420px] bg-[#dfe3ea] text-left cursor-pointer"
            >
              <img
                src={primaryItem.image}
                alt={primaryItem.alt ?? primaryItem.label}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-4 left-5 text-sm md:text-base text-white font-normal">
                {primaryItem.label}
              </span>
            </button>
          )}

          {/* Supporting Photographs */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 md:gap-5">
            {secondaryItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openPhotoById(item.id)}
                className="group relative overflow-hidden rounded-[1.5rem] aspect-[4/3] bg-[#dfe3ea] text-left cursor-pointer"
              >
                {item.image ? (
                  <>
                    <img
                      src={item.image}
                      alt={item.alt ?? item.label}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <span className="absolute bottom-3 left-3.5 right-3 text-xs md:text-sm text-white font-normal line-clamp-1">
                      {item.label}
                    </span>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center">
                    <ImageIcon className="w-5 h-5 text-[rgba(30,50,90,0.6)]" />
                    <span className="text-xs text-[#5E6470]">{item.label}</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="aspect-[4/3] rounded-[1.5rem] bg-white/70 border border-dashed border-[rgba(30,50,90,0.2)] flex flex-col items-center justify-center gap-3 p-6 text-center"
            >
              <div className="w-11 h-11 rounded-full bg-[rgba(30,50,90,0.06)] flex items-center justify-center">
                <ImageIcon className="w-5 h-5 text-[rgba(30,50,90,0.6)]" />
              </div>
              <span className="text-xs md:text-sm text-[#5E6470]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIndex !== null && realPhotos[activeIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {realPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveIndex(
                      (activeIndex - 1 + realPhotos.length) % realPhotos.length,
                    )
                  }}
                  aria-label="Previous photo"
                  className="absolute left-4 md:left-6 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveIndex((activeIndex + 1) % realPhotos.length)
                  }}
                  aria-label="Next photo"
                  className="absolute right-4 md:right-6 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.div
              key={realPhotos[activeIndex].id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center gap-3"
            >
              <img
                src={realPhotos[activeIndex].image}
                alt={realPhotos[activeIndex].alt ?? realPhotos[activeIndex].label}
                className="max-h-[80vh] w-auto max-w-full object-contain rounded-[1.25rem]"
              />
              <div className="flex items-center gap-3 text-sm text-white/85">
                <span>{realPhotos[activeIndex].label}</span>
                <span className="text-white/40">
                  {activeIndex + 1} / {realPhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
