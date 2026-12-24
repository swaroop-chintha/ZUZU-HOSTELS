import { motion } from 'motion/react'
import { UserCheck } from 'lucide-react'

interface AgePolicyProps {
  minimumAge: number
  branchName: string
}

export default function AgePolicy({ minimumAge, branchName }: AgePolicyProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
      className="bg-white/80 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.75rem] p-6 md:p-9 flex flex-col justify-between gap-6"
    >
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[rgba(30,50,90,0.06)] border border-[rgba(30,50,90,0.1)] flex items-center justify-center shrink-0">
          <UserCheck className="w-5 h-5 text-[rgba(30,50,90,0.85)]" />
        </div>
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[rgba(30,50,90,0.6)] block">
            Age Policy
          </span>
          <h2 className="text-2xl md:text-3xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
            Minimum Age Requirement
          </h2>
        </div>
      </div>

      <div className="rounded-[1.5rem] bg-[#f0f0f0] p-6 flex items-center gap-5">
        <span className="text-5xl md:text-6xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight leading-none shrink-0">
          {minimumAge}+
        </span>
        <p className="text-sm md:text-base text-[#5E6470] leading-relaxed">
          Guests must be {minimumAge} years or older to stay at {branchName}.
        </p>
      </div>
    </motion.section>
  )
}
