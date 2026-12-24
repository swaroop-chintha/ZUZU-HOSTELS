import { motion } from 'motion/react'
import {
  Ban,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Home,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserX,
  Volume1,
  VolumeX,
} from 'lucide-react'
import type { HouseRuleItem } from '../data/hostels'

interface HostelRulesProps {
  branchName: string
  rules?: HouseRuleItem[]
  subtitle?: string
}

function getRuleIcon(icon: HouseRuleItem['icon']) {
  switch (icon) {
    case 'smoking':
      return Ban
    case 'clean':
      return Sparkles
    case 'respect':
      return HeartHandshake
    case 'quiet':
      return Volume1
    case 'disturb':
      return VolumeX
    case 'visitors':
      return UserX
    case 'property':
      return Home
    case 'safety':
      return ShieldAlert
    case 'belongings':
      return Lock
    case 'shared':
      return CheckCircle2
    case 'policy':
    default:
      return ClipboardCheck
  }
}

export default function HostelRules({
  branchName,
  rules,
  subtitle = "To make everyone's stay comfortable, safe and enjoyable, please follow our hostel guidelines.",
}: HostelRulesProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[rgba(30,50,90,0.7)]" />
          <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
            Policies
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
          House Rules &amp; Policies
        </h2>
        {rules && rules.length > 0 && (
          <p className="text-sm md:text-base text-[#5E6470] max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {rules && rules.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {rules.map((rule, index) => {
            const Icon = getRuleIcon(rule.icon)
            return (
              <motion.article
                key={rule.text}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.04, 0.3),
                  ease: 'easeOut',
                }}
                className="bg-white/80 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.5rem] p-5 md:p-6 flex items-start gap-4 hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[rgba(30,50,90,0.06)] border border-[rgba(30,50,90,0.1)] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[rgba(30,50,90,0.85)]" />
                </div>
                <p className="text-sm md:text-[15px] text-[#5E6470] leading-relaxed">
                  {rule.text}
                </p>
              </motion.article>
            )
          })}
        </div>
      ) : (
        <div className="bg-white/75 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.75rem] p-6 md:p-9">
          <div className="rounded-[1.25rem] border border-dashed border-[rgba(30,50,90,0.2)] bg-[#f0f0f0]/60 p-5 text-sm text-[#5E6470] leading-relaxed">
            Editable placeholder for verified house rules, check-in/check-out
            timings, ID requirements, age restrictions, and cancellation policies
            for {branchName}.
          </div>
        </div>
      )}
    </motion.section>
  )
}
