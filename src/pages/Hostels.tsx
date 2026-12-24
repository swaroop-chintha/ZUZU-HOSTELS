import { motion } from 'motion/react'
import { Mountain } from 'lucide-react'
import Navbar from '../components/Navbar'
import BranchCard from '../components/BranchCard'
import Footer from '../components/Footer'
import { hostelBranches } from '../data/hostels'

export default function Hostels() {
  return (
    <div className="min-h-screen bg-[#f0f0f0] flex flex-col">
      <div className="w-full max-w-[1536px] mx-auto px-3 md:px-5 pt-3 md:pt-5">
        <div className="rounded-[1.5rem] md:rounded-[3rem] bg-white/50 backdrop-blur-sm border border-white/60">
          <Navbar />
        </div>
      </div>

      <main className="flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-10 pt-12 md:pt-20 pb-8">
        {/* Introductory Section */}
        <section className="flex flex-col items-center text-center max-w-4xl mx-auto mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-white/40 mb-5 w-fit"
          >
            <Mountain className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
            <span className="text-[12px] md:text-[13px] font-normal tracking-wide text-[rgba(30,50,90,0.9)]">
              FIND YOUR MOUNTAIN ESCAPE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-normal text-[#5E6470] tracking-tight leading-[1.06] mb-5"
          >
            Two destinations. One unforgettable experience.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-sm sm:text-base md:text-lg text-[#5E6470] opacity-85 leading-relaxed max-w-2xl font-normal"
          >
            Discover our mountain hostels in Shimla and Dharamshala. Find your
            stay, meet fellow travellers and experience the Himalayas.
          </motion.p>
        </section>

        {/* Destination Cards Grid */}
        <section
          aria-label="ZUZU Hostel Destinations"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {hostelBranches.map((branch, index) => (
            <BranchCard key={branch.slug} branch={branch} index={index} />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  )
}
