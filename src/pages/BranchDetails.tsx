import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ExternalLink, MapPin } from 'lucide-react'
import BranchHero from '../components/BranchHero'
import RoomSection from '../components/RoomSection'
import AmenitiesSection from '../components/AmenitiesSection'
import NearbyAttractions from '../components/NearbyAttractions'
import HostelRules from '../components/HostelRules'
import CheckInPolicy from '../components/CheckInPolicy'
import IdentificationPolicy from '../components/IdentificationPolicy'
import AgePolicy from '../components/AgePolicy'
import CancellationPolicy from '../components/CancellationPolicy'
import ContactManagement from '../components/ContactManagement'
import BookingPlatforms from '../components/BookingPlatforms'
import DirectBooking from '../components/DirectBooking'
import Footer from '../components/Footer'
import { getBranchBySlug } from '../data/hostels'

interface BranchDetailsProps {
  branchSlug: 'shimla' | 'dharamshala'
}

export default function BranchDetails({ branchSlug }: BranchDetailsProps) {
  const branch = getBranchBySlug(branchSlug)

  if (!branch) {
    return (
      <div className="min-h-screen bg-[#f0f0f0] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-3xl font-normal text-[#5E6470] mb-4">
          Branch not found
        </h1>
        <Link
          to="/hostels"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[rgba(30,50,90,0.9)] text-white text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Our Hostels
        </Link>
      </div>
    )
  }

  const displayTitle = branch.branchTitle ?? branch.name
  const displayLocation = branch.branchLocation ?? branch.location
  const hasEditorialRooms = branch.rooms.some(
    (room) => Boolean(room.images?.length) || Boolean(room.priceRange),
  )
  const hasBookingLinks = branch.bookingLinks.some((item) => Boolean(item.url))

  return (
    <div className="min-h-screen bg-[#f0f0f0] flex flex-col">
      {/* 1. Navbar + 2. Branch Hero */}
      <BranchHero branch={branch} hasBookingLinks={hasBookingLinks} />

      <main className="flex-1 w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-10 py-10 md:py-16 flex flex-col gap-16 md:gap-24">
        {/* 3. About the Hostel */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 items-start"
        >
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
              About the Hostel
            </span>
            <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight mt-2">
              {displayTitle}
            </h2>
          </div>
          <div className="lg:col-span-8 bg-white/70 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.75rem] p-6 md:p-9">
            <p className="text-base md:text-lg text-[#5E6470] leading-relaxed">
              {branch.aboutApprovedText ?? branch.aboutPlaceholder}
            </p>
            {!branch.aboutApprovedText && (
              <span className="inline-block mt-4 px-3 py-1 rounded-full bg-[#f0f0f0] text-xs text-[rgba(30,50,90,0.7)]">
                Placeholder — awaiting management-approved description
              </span>
            )}
          </div>
        </motion.section>

        {/* 4. Accommodation and Room Pricing */}
        <RoomSection rooms={branch.rooms} showMedia={hasEditorialRooms} />

        {/* 5. Amenities and Facilities */}
        <AmenitiesSection branchName={displayTitle} amenities={branch.amenities} />

        {/* 7. Nearby Attractions */}
        {branch.attractions && branch.attractions.length > 0 && (
          <NearbyAttractions
            attractions={branch.attractions}
            hostelCoordinates={branch.coordinates}
            hostelMapsUrl={branch.googleMapsUrl}
            branchName={branch.name}
            subtitle={branch.attractionsSubtitle}
            note={branch.attractionsNote}
          />
        )}

        {/* 8. House Rules and Policies (+ Location card when no contacts section) */}
        {branch.contacts && branch.contacts.length > 0 ? (
          <HostelRules branchName={displayTitle} rules={branch.rules} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <HostelRules branchName={displayTitle} rules={branch.rules} />

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
              className="bg-white/75 backdrop-blur-md border border-[rgba(30,50,90,0.08)] rounded-[1.75rem] p-6 md:p-9 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[rgba(30,50,90,0.06)] flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[rgba(30,50,90,0.85)]" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[rgba(30,50,90,0.6)] block">
                      Location
                    </span>
                    <h2 className="text-2xl md:text-3xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
                      Find {branch.name}
                    </h2>
                  </div>
                </div>

                <div className="rounded-[1.25rem] border border-dashed border-[rgba(30,50,90,0.2)] bg-[#f0f0f0]/60 p-5 flex flex-col gap-1.5">
                  <span className="text-sm font-normal text-[rgba(30,50,90,0.9)]">
                    {displayLocation}
                  </span>
                  <span className="text-xs md:text-sm text-[#5E6470]">
                    {branch.address ??
                      'Exact branch address will be added once supplied by management.'}
                  </span>
                </div>
              </div>

              {branch.googleMapsUrl ? (
                <a
                  href={branch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 w-fit bg-[rgba(30,50,90,0.9)] text-white rounded-full pl-5 pr-2 py-2 text-sm hover:bg-[rgba(30,50,90,1)] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <span className="bg-white/20 p-1.5 rounded-full flex items-center justify-center">
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-[#f0f0f0] text-xs md:text-sm text-[#5E6470]">
                  <MapPin className="w-4 h-4" />
                  Google Maps link placeholder
                </span>
              )}
            </motion.section>
          </div>
        )}

        {/* 9. Check-in and Check-out */}
        {branch.checkInPolicy && <CheckInPolicy policy={branch.checkInPolicy} />}

        {/* 10. Identification and Age Policy */}
        {(branch.identificationItems || branch.minimumAge) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {branch.identificationItems && (
              <IdentificationPolicy items={branch.identificationItems} />
            )}
            {branch.minimumAge && (
              <AgePolicy
                minimumAge={branch.minimumAge}
                branchName={displayTitle}
              />
            )}
          </div>
        )}

        {/* 11. Cancellation and Refund Policy */}
        {branch.cancellationPolicy && (
          <CancellationPolicy policy={branch.cancellationPolicy} />
        )}

        {/* 12. Contact Management */}
        {branch.contacts && branch.contacts.length > 0 && (
          <ContactManagement
            contacts={branch.contacts}
            location={branch.address ?? displayLocation}
            googleMapsUrl={branch.googleMapsUrl}
            branchName={branch.name}
          />
        )}

        {/* 13. Online Booking Platforms */}
        <BookingPlatforms
          branchName={branch.name}
          subtitle={
            hasBookingLinks
              ? branch.slug === 'shimla'
                ? 'Choose your preferred booking platform and reserve your Himalayan stay.'
                : 'Reserve your stay through your preferred booking platform.'
              : `Bookings are handled securely through external platforms. Official branch-specific links for ${branch.name} will appear here once supplied.`
          }
          bookingLinks={branch.bookingLinks}
        />

        {/* 14. Direct Offline Booking */}
        {branch.hasDirectBooking &&
          branch.contacts &&
          branch.contacts.length > 0 && (
            <DirectBooking
              contacts={branch.contacts}
              callHref={branch.directBookingPhone}
              callLabel={branch.directBookingCallLabel}
              whatsappUrl={branch.directBookingWhatsappUrl}
            />
          )}
      </main>

      {/* 15. Existing Website Footer */}
      <Footer />
    </div>
  )
}
