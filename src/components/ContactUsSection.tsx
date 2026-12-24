import { motion } from 'motion/react'
import { Mail, MapPin, MessageCircle, Mountain, Phone } from 'lucide-react'
import { siteContact } from '../data/hostels'

export default function ContactUsSection() {
  return (
    <motion.section
      id="contact-us"
      aria-label="Contact Us"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-10 pt-14 md:pt-20 pb-8"
    >
      <div className="flex flex-col items-start gap-2 mb-8 md:mb-10">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#263C60]/65">
          Get in Touch
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#263C60] tracking-tight leading-[1.08]">
          Let&apos;s Plan Your Mountain Escape.
        </h2>
        <p className="text-sm md:text-base text-[#5E6470] max-w-xl">
          Have questions about your stay? We&apos;re just a message or call away.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* General Enquiries */}
        <motion.article
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-[1.5rem] border border-[#263C60]/8 p-6 flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-3">
            <div className="w-10 h-10 rounded-full bg-[#263C60]/6 flex items-center justify-center">
              <Mail className="w-4 h-4 text-[#263C60]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-[#263C60]/60">
                General Enquiries
              </span>
              <h3 className="text-xl font-normal text-[#263C60]">
                Email Us
              </h3>
            </div>
          </div>

          <a
            href={siteContact.generalEmailHref}
            className="inline-flex items-center gap-2 text-sm text-[#263C60] bg-[#f0f0f0] hover:bg-[#263C60]/10 transition-colors rounded-full px-4 py-2.5 w-fit max-w-full"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span className="truncate">{siteContact.generalEmail}</span>
          </a>
        </motion.article>

        {/* ZUZU Shimla */}
        <motion.article
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-[1.5rem] border border-[#263C60]/8 p-6 flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-3">
            <div className="w-10 h-10 rounded-full bg-[#263C60]/6 flex items-center justify-center">
              <Mountain className="w-4 h-4 text-[#263C60]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-[#263C60]/60">
                {siteContact.shimla.title}
              </span>
              <h3 className="text-xl font-normal text-[#263C60]">
                {siteContact.shimla.contactName}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={siteContact.shimla.phoneHref}
              className="inline-flex items-center gap-2 text-sm text-[#263C60] bg-[#f0f0f0] hover:bg-[#263C60]/10 transition-colors rounded-full px-4 py-2.5 w-fit"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>{siteContact.shimla.phoneDisplay}</span>
            </a>

            <a
              href={siteContact.shimla.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message ZUZU Shimla on WhatsApp"
              className="inline-flex items-center gap-1.5 text-sm text-white bg-[#263C60] hover:bg-[#1e325a] transition-colors rounded-full px-4 py-2.5 w-fit"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.article>

        {/* ZUZU Dharamshala */}
        <motion.article
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-[1.5rem] border border-[#263C60]/8 p-6 flex flex-col justify-between gap-5"
        >
          <div className="flex flex-col gap-3">
            <div className="w-10 h-10 rounded-full bg-[#263C60]/6 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#263C60]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] uppercase tracking-wider text-[#263C60]/60">
                {siteContact.dharamshala.title}
              </span>
              <h3 className="text-xl font-normal text-[#263C60]">
                Branch Management
              </h3>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-[#5E6470]">
                {siteContact.dharamshala.owner.role} ·{' '}
                {siteContact.dharamshala.owner.name}
              </span>
              <a
                href={siteContact.dharamshala.owner.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-[#263C60] bg-[#f0f0f0] hover:bg-[#263C60]/10 transition-colors rounded-full px-4 py-2 w-fit"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>{siteContact.dharamshala.owner.phoneDisplay}</span>
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-[#5E6470]">
                {siteContact.dharamshala.manager.role} ·{' '}
                {siteContact.dharamshala.manager.name}
              </span>
              <a
                href={siteContact.dharamshala.manager.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-[#263C60] bg-[#f0f0f0] hover:bg-[#263C60]/10 transition-colors rounded-full px-4 py-2 w-fit"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>{siteContact.dharamshala.manager.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </motion.article>
      </div>
    </motion.section>
  )
}
