import { motion } from 'motion/react'
import { IdCard } from 'lucide-react'
import type { IdentificationItem } from '../data/hostels'

interface IdentificationPolicyProps {
  items: IdentificationItem[]
}

export default function IdentificationPolicy({
  items,
}: IdentificationPolicyProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-white/80 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.75rem] p-6 md:p-9 flex flex-col gap-5"
    >
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[rgba(30,50,90,0.06)] border border-[rgba(30,50,90,0.1)] flex items-center justify-center shrink-0">
          <IdCard className="w-5 h-5 text-[rgba(30,50,90,0.85)]" />
        </div>
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[rgba(30,50,90,0.6)] block">
            Identification
          </span>
          <h2 className="text-2xl md:text-3xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
            Valid ID Required at Check-in
          </h2>
        </div>
      </div>

      <p className="text-sm md:text-base text-[#5E6470] leading-relaxed">
        All guests must present valid identification at check-in.
      </p>

      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li
            key={item.document}
            className="flex flex-wrap items-center justify-between gap-2 rounded-[1rem] bg-[#f0f0f0] px-4 py-3 text-sm md:text-base"
          >
            <span className="text-[rgba(30,50,90,0.95)] font-normal">
              {item.document}
            </span>
            <span className="text-xs md:text-sm text-[#5E6470]">
              {item.purpose}
            </span>
          </li>
        ))}
      </ul>
    </motion.section>
  )
}
