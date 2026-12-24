import { motion } from 'motion/react'
import { Clock, LogIn, LogOut } from 'lucide-react'
import type { CheckInPolicyData } from '../data/hostels'

interface CheckInPolicyProps {
  policy: CheckInPolicyData
}

export default function CheckInPolicy({ policy }: CheckInPolicyProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-white/80 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[2rem] p-6 md:p-10 flex flex-col gap-7"
    >
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[rgba(30,50,90,0.06)] border border-[rgba(30,50,90,0.1)] flex items-center justify-center shrink-0">
          <Clock className="w-5 h-5 text-[rgba(30,50,90,0.85)]" />
        </div>
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[rgba(30,50,90,0.6)] block">
            Timings
          </span>
          <h2 className="text-2xl md:text-3xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
            Check-in &amp; Check-out
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        <div className="rounded-[1.5rem] bg-[#f0f0f0] p-6 md:p-7 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-wider text-[rgba(30,50,90,0.6)]">
              Check-in
            </span>
            <span className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
              {policy.checkIn}
            </span>
          </div>
          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0">
            <LogIn className="w-5 h-5 text-[rgba(30,50,90,0.85)]" />
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-[#f0f0f0] p-6 md:p-7 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-wider text-[rgba(30,50,90,0.6)]">
              Check-out
            </span>
            <span className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
              {policy.checkOut}
            </span>
          </div>
          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0">
            <LogOut className="w-5 h-5 text-[rgba(30,50,90,0.85)]" />
          </div>
        </div>
      </div>

      <div className="pt-5 border-t border-[rgba(30,50,90,0.08)]">
        <span className="text-xs uppercase tracking-wider text-[rgba(30,50,90,0.6)] block mb-1.5">
          Early Arrival / Late Departure
        </span>
        <p className="text-sm md:text-base text-[#5E6470] leading-relaxed">
          {policy.earlyLateNote}
        </p>
      </div>
    </motion.section>
  )
}
