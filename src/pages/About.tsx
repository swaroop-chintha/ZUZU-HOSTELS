import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, Compass, MapPin, Users, Wallet } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getBranchBySlug } from '../data/hostels'

const philosophyItems = [
  {
    title: 'Travel Affordably',
    description: 'Comfortable stays without unnecessary expenses.',
    icon: Wallet,
  },
  {
    title: 'Meet People',
    description: 'Connect with fellow travellers and share experiences.',
    icon: Users,
  },
  {
    title: 'Explore More',
    description: 'Discover mountain destinations, local culture and nature.',
    icon: Compass,
  },
]

const locationSummaries = [
  {
    slug: 'shimla' as const,
    name: 'Shimla',
    location: 'Upper Kaithu, Shimla, Himachal Pradesh',
    points: [
      'Mountain escapes and peaceful surroundings.',
      'Affordable dormitories and private rooms.',
    ],
  },
  {
    slug: 'dharamshala' as const,
    name: 'Dharamshala',
    location: 'Bhagsu Nag, Dharamshala, Himachal Pradesh',
    points: [
      'Experience the charm of Bhagsu and McLeod Ganj.',
      'Comfortable dormitories and private rooms.',
    ],
  },
]

export default function About() {
  return (
    <div className="min-h-screen bg-[#f0f0f0] flex flex-col">
      <div className="w-full max-w-[1536px] mx-auto px-3 md:px-5 pt-3 md:pt-5">
        <div className="rounded-[1.5rem] md:rounded-[3rem] bg-white/50 backdrop-blur-sm border border-white/60">
          <Navbar />
        </div>
      </div>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 pt-12 md:pt-16 pb-8 flex flex-col gap-12 md:gap-16">
        {/* Intro */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col gap-4 max-w-3xl"
        >
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#263C60]/65">
            ABOUT ZUZU
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal text-[#263C60] tracking-tight leading-[1.06]">
            More Than Just a Place to Stay.
          </h1>
          <div className="flex flex-col gap-3 text-sm sm:text-base md:text-[17px] text-[#5E6470] leading-relaxed max-w-2xl pt-1">
            <p>
              ZUZU Hostels is a place for travellers to slow down, explore the
              mountains and connect with people from different walks of life.
            </p>
            <p>
              Whether you&apos;re travelling solo, meeting new friends or
              discovering the beauty of the Himalayas, we offer comfortable,
              affordable stays with a welcoming and friendly atmosphere.
            </p>
          </div>
        </motion.section>

        {/* Our Locations */}
        <section className="flex flex-col gap-5">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#263C60]/65">
            OUR LOCATIONS
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {locationSummaries.map((loc, index) => {
              const branch = getBranchBySlug(loc.slug)
              return (
                <motion.article
                  key={loc.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: 'easeOut',
                  }}
                  className="group bg-white rounded-[1.5rem] overflow-hidden border border-[#263C60]/8 flex flex-col"
                >
                  <Link
                    to={`/hostels/${loc.slug}`}
                    className="block relative aspect-[16/9] overflow-hidden bg-[#dfe3ea]"
                  >
                    {branch && (
                      <img
                        src={branch.heroImage}
                        alt={branch.heroImageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                  </Link>

                  <div className="p-5 md:p-6 flex flex-col gap-3 flex-1 justify-between">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-2xl font-normal text-[#263C60] tracking-tight">
                          {loc.name}
                        </h2>
                        <Link
                          to={`/hostels/${loc.slug}`}
                          aria-label={`Explore ${loc.name}`}
                          className="w-8 h-8 rounded-full bg-[#f0f0f0] flex items-center justify-center text-[#263C60] hover:bg-[#263C60]/10 transition-colors shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-[#263C60]/70">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{loc.location}</span>
                      </div>

                      <ul className="flex flex-col gap-1 text-sm text-[#5E6470] pt-1">
                        {loc.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </section>

        {/* Our Philosophy */}
        <section className="flex flex-col gap-5">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#263C60]/65">
            OUR PHILOSOPHY
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {philosophyItems.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: 'easeOut',
                  }}
                  className="bg-white rounded-[1.25rem] p-5 border border-[#263C60]/8 flex flex-col gap-2.5"
                >
                  <div className="w-9 h-9 rounded-full bg-[#263C60]/6 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#263C60]" />
                  </div>
                  <h3 className="text-base font-normal text-[#263C60]">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-[#5E6470] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="bg-white rounded-[1.75rem] border border-[#263C60]/8 p-7 md:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <h2 className="text-2xl sm:text-3xl font-normal text-[#263C60] tracking-tight">
            Your Next Mountain Story Starts Here.
          </h2>

          <Link
            to="/hostels"
            className="inline-flex items-center gap-2.5 bg-[#263C60] text-white rounded-full pl-5 pr-2 py-2.5 text-sm font-normal hover:bg-[#1e325a] transition-colors shrink-0 group"
          >
            <span>Explore Our Hostels</span>
            <span className="bg-white/20 p-1.5 rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </motion.section>
      </main>

      <Footer />
    </div>
  )
}
