import { motion } from 'motion/react'
import Navbar from './Navbar'
import HeroBadge from './HeroBadge'
import BottomRightCorner from './BottomRightCorner'

export default function Hero() {
  return (
    <div className="w-full min-h-screen h-[100svh] flex items-center justify-center p-3 md:p-5 bg-[#f0f0f0]">
      <section className="relative w-full max-w-[1536px] h-full rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-none flex flex-col items-center bg-white/10 group">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[65%] lg:object-center z-0"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260428_193507_4286c423-2fd9-4efd-92bd-91a939453fc1.mp4"
            type="video/mp4"
          />
        </video>

        {/* Content Layer */}
        <div className="relative z-10 w-full h-full flex flex-col items-center">
          <Navbar />

          {/* Main Hero Text */}
          <div className="w-full flex flex-col items-center pt-4 sm:pt-8 px-5 sm:px-6 text-center max-w-4xl">
            <HeroBadge />
            <motion.h1
              initial={{ opacity: 0.99, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-[80px] font-normal text-[#3f4552] mb-2 tracking-tight leading-[1.05]"
            >
              Stay Above the Ordinary.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0.99 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="text-sm sm:text-base md:text-lg text-[#3f4552] leading-relaxed max-w-xl font-normal"
            >
              Discover the beauty of the Himalayas, meet fellow travellers, and
              experience affordable, comfortable stays at ZUZU Hostels.
            </motion.p>
          </div>

          <BottomRightCorner />
        </div>
      </section>
    </div>
  )
}
