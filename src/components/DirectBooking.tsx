import { motion } from 'motion/react'
import { MessageCircle, Phone } from 'lucide-react'
import type { ContactPerson } from '../data/hostels'

interface DirectBookingProps {
  contacts: ContactPerson[]
  callHref?: string
  callLabel?: string
  whatsappUrl?: string
}

export default function DirectBooking({
  contacts,
  callHref,
  callLabel = 'Call Management',
  whatsappUrl,
}: DirectBookingProps) {
  const manager = contacts.find((c) =>
    c.role.toLowerCase().includes('manager'),
  )
  const primaryContact = manager ?? contacts[0]
  const resolvedCallHref = callHref ?? primaryContact?.phoneHref

  return (
    <motion.section
      id="direct-booking"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="scroll-mt-10 bg-white/85 backdrop-blur-md border border-[rgba(30,50,90,0.1)] rounded-[2rem] md:rounded-[2.75rem] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
    >
      <div className="flex flex-col gap-2.5 max-w-xl">
        <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
          Direct Enquiry
        </span>
        <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
          Prefer Booking Directly?
        </h2>
        <p className="text-sm md:text-base text-[#5E6470] leading-relaxed">
          Looking for a stay during the off-season or checking for available
          rooms? Get in touch with our hostel management for direct booking
          enquiries.
        </p>
        <p className="text-xs text-[#5E6470]/90">
          Direct bookings are subject to room or bed availability and
          confirmation by hostel management.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
        {resolvedCallHref && (
          <a
            href={resolvedCallHref}
            className="inline-flex items-center justify-center gap-2.5 bg-[rgba(30,50,90,0.92)] text-white rounded-full pl-5 pr-2 py-2.5 text-sm font-normal hover:bg-[rgba(30,50,90,1)] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>{callLabel}</span>
            <span className="bg-white/20 p-1.5 rounded-full flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </span>
          </a>
        )}

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-[#f0f0f0] text-[rgba(30,50,90,0.92)] border border-[rgba(30,50,90,0.12)] rounded-full pl-5 pr-2 py-2.5 text-sm font-normal hover:bg-[rgba(30,50,90,0.08)] transition-colors"
          >
            <span>WhatsApp the Hostel</span>
            <span className="bg-[rgba(30,50,90,0.1)] p-1.5 rounded-full flex items-center justify-center">
              <MessageCircle className="w-4 h-4" />
            </span>
          </a>
        ) : (
          <>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 bg-[#f0f0f0] text-[rgba(30,50,90,0.92)] border border-[rgba(30,50,90,0.12)] rounded-full pl-5 pr-2 py-2.5 text-sm font-normal hover:bg-[rgba(30,50,90,0.08)] transition-colors"
            >
              <span>Contact for Direct Booking</span>
              <span className="bg-[rgba(30,50,90,0.1)] p-1.5 rounded-full flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </span>
            </a>

            <span
              title="WhatsApp number will be linked once verified by management"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-dashed border-[rgba(30,50,90,0.22)] text-xs text-[#5E6470]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp (pending verification)</span>
            </span>
          </>
        )}
      </div>
    </motion.section>
  )
}
