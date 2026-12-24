import RoomCard from './RoomCard'
import EditorialRoomSection from './EditorialRoomSection'
import type { RoomType } from '../data/hostels'

interface RoomSectionProps {
  rooms: RoomType[]
  showMedia?: boolean
}

export default function RoomSection({ rooms, showMedia = false }: RoomSectionProps) {
  if (showMedia) {
    return (
      <section
        id="rooms"
        className="scroll-mt-10 w-full max-w-5xl mx-auto flex flex-col gap-6 md:gap-8"
      >
        <div className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
            Accommodation
          </span>
          <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
            Rooms &amp; Dormitories
          </h2>
        </div>

        <div className="flex flex-col gap-6 md:gap-7">
          {rooms.map((room, index) => (
            <EditorialRoomSection
              key={room.id}
              roomNumber={String(index + 1).padStart(2, '0')}
              category={
                room.category === 'dormitory'
                  ? 'SHARED ACCOMMODATION'
                  : 'PRIVATE ACCOMMODATION'
              }
              title={room.name}
              description={room.description ?? ''}
              configuration={room.bedType}
              roomsAvailable={room.roomCount}
              priceRange={room.priceRange ?? ''}
              images={
                room.images && room.images.length > 0
                  ? room.images
                  : room.image
                    ? [{ src: room.image, alt: room.imageAlt ?? room.name }]
                    : []
              }
              reverseLayout={index % 2 === 1}
              bookingHref="#booking"
            />
          ))}
        </div>
      </section>
    )
  }

  const dormRooms = rooms.filter((room) => room.category === 'dormitory')
  const privateRooms = rooms.filter((room) => room.category === 'private')

  return (
    <section id="rooms" className="scroll-mt-10 flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
          Accommodation
        </span>
        <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
          Rooms &amp; Dormitories
        </h2>
      </div>

      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h3 className="text-lg md:text-xl font-normal text-[#5E6470]">
            Dormitory Rooms
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {dormRooms.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg md:text-xl font-normal text-[#5E6470]">
            Private Rooms
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            {privateRooms.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
