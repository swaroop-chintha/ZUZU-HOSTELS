import { motion } from 'motion/react'
import { ExternalLink, MapPin, Phone, UserRound } from 'lucide-react'
import type { ContactPerson } from '../data/hostels'

interface ContactManagementProps {
  contacts: ContactPerson[]
  location: string
  googleMapsUrl?: string
  branchName: string
}

export default function ContactManagement({
  contacts,
  location,
  googleMapsUrl,
  branchName,
}: ContactManagementProps) {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="scroll-mt-10 flex flex-col gap-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
            Contact Management
          </span>
          <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
            Get in Touch
          </h2>
          <p className="text-sm md:text-base text-[#5E6470]">{location}</p>
        </div>

        {googleMapsUrl && (
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 w-fit bg-[rgba(30,50,90,0.9)] text-white rounded-full pl-5 pr-2 py-2 text-xs md:text-sm hover:bg-[rgba(30,50,90,1)] transition-colors shrink-0"
          >
            <MapPin className="w-4 h-4" />
            <span>{branchName} Location</span>
            <span className="bg-white/20 p-1.5 rounded-full flex items-center justify-center">
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {contacts.map((person, index) => (
          <motion.article
            key={person.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
            className="bg-white/80 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.75rem] p-6 md:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5"
          >
            {person.image ? (
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border border-[rgba(30,50,90,0.12)] shrink-0 bg-[#dfe3ea]">
                <img
                  src={person.image}
                  alt={person.imageAlt ?? person.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[rgba(30,50,90,0.06)] border border-[rgba(30,50,90,0.1)] flex items-center justify-center shrink-0">
                <UserRound className="w-8 h-8 text-[rgba(30,50,90,0.65)]" />
              </div>
            )}

            <div className="flex flex-col gap-2 min-w-0">
              <span className="text-[11px] uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
                {person.role}
              </span>
              <h3 className="text-2xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
                {person.name}
              </h3>
              <a
                href={person.phoneHref}
                className="inline-flex items-center gap-2 w-fit mt-1 px-4 py-2 rounded-full bg-[#f0f0f0] text-sm text-[rgba(30,50,90,0.9)] hover:bg-[rgba(30,50,90,0.1)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[rgba(30,50,90,0.8)] shrink-0" />
                <span>{person.phoneDisplay}</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      <p className="text-xs text-[#5E6470]">
        Note: Contact details are editable and should be confirmed with
        management before public launch.
      </p>
    </motion.section>
  )
}
