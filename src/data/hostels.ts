import dorm1Dharamshala from '../assets/dharamshala/dorm-1-new.jpeg'
import dorm2Dharamshala from '../assets/dharamshala/dorm-2-new.jpeg'
import dorm3Dharamshala from '../assets/dharamshala/dorm-3-new.jpeg'
import commonAreaDharamshala from '../assets/dharamshala/common-area-2-new.jpeg'
import branchHeroCommonAreaDharamshala from '../assets/dharamshala/common-area-new.jpeg'
import hostelFrontLookDharamshala from '../assets/dharamshala/hostel-front-look.webp'
import deluxeRoomDharamshala from '../assets/dharamshala/deluxe-1-new.jpeg'
import deluxeRoom2Dharamshala from '../assets/dharamshala/deluxe-2-new.jpeg'
import economyRoomDharamshala from '../assets/dharamshala/economy-1-new.jpeg'
import economyRoom2Dharamshala from '../assets/dharamshala/economy-2-new.jpeg'
import economyRoom3Dharamshala from '../assets/dharamshala/economy-3-new.jpeg'
import ownerDharamshala from '../assets/dharamshala/owner-new.jpeg'

import shimlaOpening from '../assets/shimla/shimla-hostel-opening.webp'
import shimlaDorm1 from '../assets/shimla/dorm-1.jpeg'
import shimlaDorm2 from '../assets/shimla/dorm-2.jpg'
import shimlaEconomy1 from '../assets/shimla/economy-1.jpeg'
import shimlaEconomy2 from '../assets/shimla/economy-2.jpeg'
import shimlaEconomy3 from '../assets/shimla/economy-3.jpeg'
import shimlaDeluxe1 from '../assets/shimla/deluxe-1.jpeg'
import shimlaDeluxe2 from '../assets/shimla/deluxe-2.jpeg'

export type RoomCategory = 'dormitory' | 'private'

export interface RoomType {
  id: string
  name: string
  category: RoomCategory
  beds?: number
  roomCount?: number
  bedType?: string
  description?: string
  priceRange?: string
  image?: string
  imageAlt?: string
  images?: { src: string; alt: string }[]
}

export interface BookingPlatformLink {
  platform: 'Agoda' | 'Booking.com' | 'Other'
  label: string
  url?: string
}

export interface GalleryItem {
  id: string
  label: string
  image?: string
  alt?: string
}

export interface GeoPoint {
  lat: number
  lng: number
}

export interface NearbyAttraction {
  id: string
  name: string
  distance: string
  icon: 'temple' | 'waterfall' | 'trek' | 'landmark'
  coordinates?: GeoPoint
  mapsUrl?: string
}

export interface ContactPerson {
  role: string
  name: string
  phoneDisplay: string
  phoneHref: string
  image?: string
  imageAlt?: string
}

export interface CheckInPolicyData {
  checkIn: string
  checkOut: string
  earlyLateNote: string
}

export interface IdentificationItem {
  document: string
  purpose: string
}

export interface HouseRuleItem {
  text: string
  icon:
    | 'smoking'
    | 'clean'
    | 'respect'
    | 'quiet'
    | 'disturb'
    | 'visitors'
    | 'property'
    | 'safety'
    | 'belongings'
    | 'shared'
    | 'policy'
}

export interface CancellationPolicyData {
  onlineText: string
  directText: string
}

export type AmenityIcon =
  | 'wifi'
  | 'hotWater'
  | 'toiletries'
  | 'charging'
  | 'lockers'
  | 'linen'
  | 'heater'
  | 'luggage'
  | 'water'
  | 'games'
  | 'books'
  | 'lounge'

export interface AmenityItem {
  id: string
  label: string
  icon: AmenityIcon
  chargeable?: boolean
  verified: boolean
}

export interface HostelBranch {
  slug: 'shimla' | 'dharamshala'
  number: string
  name: string
  branchTitle?: string
  heroHeading?: string
  location: string
  branchLocation?: string
  shortDescription: string
  branchDescription?: string
  ctaLabel: string
  heroImage: string
  heroImageAlt: string
  branchHeroImage?: string
  branchHeroImageAlt?: string
  isTemporaryImage: boolean
  aboutPlaceholder: string
  aboutApprovedText?: string
  rooms: RoomType[]
  amenities?: AmenityItem[]
  gallery: GalleryItem[]
  attractions?: NearbyAttraction[]
  attractionsSubtitle?: string
  attractionsNote?: string
  contacts?: ContactPerson[]
  rules?: HouseRuleItem[]
  checkInPolicy?: CheckInPolicyData
  identificationItems?: IdentificationItem[]
  minimumAge?: number
  cancellationPolicy?: CancellationPolicyData
  hasDirectBooking?: boolean
  directBookingPhone?: string
  directBookingCallLabel?: string
  directBookingWhatsappUrl?: string
  address?: string
  coordinates?: GeoPoint
  googleMapsUrl?: string
  bookingLinks: BookingPlatformLink[]
}

export const siteContact = {
  generalEmail: 'vybhavswaroop.chintha@gmail.com',
  generalEmailHref: 'mailto:vybhavswaroop.chintha@gmail.com',
  shimla: {
    title: 'ZUZU Shimla',
    contactName: 'Ayush',
    phoneDisplay: '+91 76500 50010',
    phoneHref: 'tel:+917650050010',
    whatsappUrl: 'https://wa.me/917650050010',
  },
  dharamshala: {
    title: 'ZUZU Dharamshala',
    owner: {
      role: 'Property Owner',
      name: 'Anjali Verma',
      phoneDisplay: '+91 94182 91083',
      phoneHref: 'tel:+919418291083',
    },
    manager: {
      role: 'Property Manager',
      name: 'Sam Shergill',
      phoneDisplay: '+91 91495 37511',
      phoneHref: 'tel:+919149537511',
    },
  },
}

export const hostelBranches: HostelBranch[] = [
  {
    slug: 'shimla',
    number: '01',
    name: 'ZUZU Shimla',
    branchTitle: 'ZUZU Hostels Shimla',
    heroHeading: 'Your Himalayan Escape Starts Here.',
    location: 'Shimla, Himachal Pradesh',
    branchLocation: 'Upper Kaithu, Shimla, Himachal Pradesh',
    shortDescription:
      'Discover the charm of the hills, connect with fellow travellers and find your mountain escape.',
    branchDescription:
      'Discover the charm of Shimla at ZUZU Hostels. Wake up to beautiful mountain surroundings, connect with fellow travellers and enjoy comfortable, affordable stays in the heart of the Himalayas.',
    ctaLabel: 'Explore Shimla',
    heroImage: shimlaOpening,
    heroImageAlt: 'ZUZU Hostels Shimla in Upper Kaithu, Himachal Pradesh',
    isTemporaryImage: false,
    aboutPlaceholder:
      'Discover the charm of Shimla at ZUZU Hostels. Wake up to beautiful mountain surroundings, connect with fellow travellers and enjoy comfortable, affordable stays in the heart of the Himalayas.',
    aboutApprovedText:
      'Discover the charm of Shimla at ZUZU Hostels, located at Prairie Lodge Building, Upper Kaithu, Near Himalayan Public School, Tarahall, Shimla, Himachal Pradesh 171003, India. Wake up to beautiful mountain surroundings, connect with fellow travellers and enjoy comfortable, affordable stays in the heart of the Himalayas.',
    address:
      'Prairie Lodge Building, Upper Kaithu, Near Himalayan Public School, Tarahall, Shimla, Himachal Pradesh 171003, India.',
    coordinates: { lat: 31.1128, lng: 77.1633 },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=ZUZU+Hostels+Prairie+Lodge+Upper+Kaithu+Shimla',
    rooms: [
      {
        id: 'shimla-multi-bed-dorm',
        name: 'Multi-Bed Dormitory',
        category: 'dormitory',
        description:
          'Enjoy an affordable and friendly shared stay, meet fellow travellers and experience the welcoming backpacker atmosphere of ZUZU Shimla.',
        priceRange: '₹350 – ₹600',
        image: shimlaDorm1,
        imageAlt: 'Multi-Bed Dormitory at ZUZU Hostels Shimla',
        images: [
          {
            src: shimlaDorm1,
            alt: 'Multi-Bed Dormitory at ZUZU Hostels Shimla',
          },
          {
            src: shimlaDorm2,
            alt: 'Shared dormitory interior at ZUZU Hostels Shimla',
          },
        ],
      },
      {
        id: 'shimla-economy',
        name: 'Economy Room',
        category: 'private',
        roomCount: 3,
        bedType: 'Double Bed',
        description:
          'A comfortable private space for travellers looking for a peaceful and relaxing stay in Shimla.',
        priceRange: '₹1,200 – ₹1,300',
        image: shimlaEconomy1,
        imageAlt: 'Economy Room at ZUZU Hostels Shimla',
        images: [
          {
            src: shimlaEconomy1,
            alt: 'Economy Room at ZUZU Hostels Shimla',
          },
          {
            src: shimlaEconomy2,
            alt: 'Economy Room interior view at ZUZU Hostels Shimla',
          },
          {
            src: shimlaEconomy3,
            alt: 'Economy Room alternate angle at ZUZU Hostels Shimla',
          },
        ],
      },
      {
        id: 'shimla-deluxe',
        name: 'Deluxe Room',
        category: 'private',
        roomCount: 2,
        bedType: 'Double Bed',
        description:
          'Enjoy a comfortable private stay with an inviting atmosphere and beautiful surroundings at ZUZU Shimla.',
        priceRange: '₹1,300 – ₹1,500',
        image: shimlaDeluxe1,
        imageAlt: 'Deluxe Room at ZUZU Hostels Shimla',
        images: [
          {
            src: shimlaDeluxe1,
            alt: 'Deluxe Room at ZUZU Hostels Shimla',
          },
          {
            src: shimlaDeluxe2,
            alt: 'Deluxe Room alternate angle at ZUZU Hostels Shimla',
          },
        ],
      },
    ],
    amenities: [
      { id: 'shimla-wifi', label: 'Free Wi-Fi', icon: 'wifi', verified: true },
      { id: 'shimla-water-hot', label: 'Hot Water', icon: 'hotWater', verified: true },
      { id: 'shimla-toiletries', label: 'Toiletries', icon: 'toiletries', verified: true },
      { id: 'shimla-charging', label: 'Charging Points', icon: 'charging', verified: true },
      { id: 'shimla-lockers', label: 'Personal Lockers', icon: 'lockers', verified: true },
      { id: 'shimla-linen', label: 'Fresh Bed Linen', icon: 'linen', verified: true },
      { id: 'shimla-heater', label: 'Room Heater*', icon: 'heater', chargeable: true, verified: true },
      { id: 'shimla-luggage', label: 'Luggage Storage', icon: 'luggage', verified: true },
      { id: 'shimla-drinking', label: 'Drinking Water', icon: 'water', verified: true },
      { id: 'shimla-games', label: 'Indoor Games', icon: 'games', verified: true },
      { id: 'shimla-books', label: 'Books & Reading Corner', icon: 'books', verified: true },
      { id: 'shimla-lounge', label: 'Common Lounge', icon: 'lounge', verified: true },
    ],
    gallery: [
      {
        id: 'shimla-g1',
        label: 'Deluxe Room',
        image: shimlaDeluxe1,
        alt: 'Deluxe Room at ZUZU Hostels Shimla',
      },
      {
        id: 'shimla-g2',
        label: 'Multi-Bed Dormitory',
        image: shimlaDorm1,
        alt: 'Multi-Bed Dormitory at ZUZU Hostels Shimla',
      },
      {
        id: 'shimla-g3',
        label: 'Shared Dormitory',
        image: shimlaDorm2,
        alt: 'Shared dormitory interior at ZUZU Hostels Shimla',
      },
      {
        id: 'shimla-g4',
        label: 'Economy Room',
        image: shimlaEconomy1,
        alt: 'Economy Room at ZUZU Hostels Shimla',
      },
      {
        id: 'shimla-g5',
        label: 'Economy Room — View 2',
        image: shimlaEconomy2,
        alt: 'Economy Room view 2 at ZUZU Hostels Shimla',
      },
      {
        id: 'shimla-g6',
        label: 'Economy Room — View 3',
        image: shimlaEconomy3,
        alt: 'Economy Room view 3 at ZUZU Hostels Shimla',
      },
      {
        id: 'shimla-g7',
        label: 'Deluxe Room — View 2',
        image: shimlaDeluxe2,
        alt: 'Deluxe Room alternate angle at ZUZU Hostels Shimla',
      },
    ],
    attractionsSubtitle:
      "Discover Shimla's heritage, scenic viewpoints and beautiful mountain surroundings.",
    attractionsNote:
      "Distances shown are approximate third-party estimates (not guaranteed walking routes) and reflect Shimla's hilly terrain. Verify directions on Google Maps before travel.",
    attractions: [
      {
        id: 'chitkara-park',
        name: 'Chitkara Park',
        distance: 'Approx. 140 m',
        icon: 'landmark',
        coordinates: { lat: 31.1129, lng: 77.1625 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Chitkara+Park+Kaithu+Shimla',
      },
      {
        id: 'jai-durge-mandir',
        name: 'Jai Durge Mata Mandir',
        distance: 'Approx. 350 m',
        icon: 'temple',
        coordinates: { lat: 31.1115, lng: 77.1642 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Jai+Durge+Mata+Mandir+Kaithu+Shimla',
      },
      {
        id: 'mythe-estate',
        name: 'The Mythe Estate',
        distance: 'Approx. 390 m',
        icon: 'landmark',
        coordinates: { lat: 31.1099, lng: 77.162 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=The+Mythe+Estate+Kaithu+Shimla',
      },
      {
        id: 'victory-tunnel',
        name: 'Victory Tunnel',
        distance: 'Approx. 0.9–1.1 km',
        icon: 'landmark',
        coordinates: { lat: 31.1053, lng: 77.164 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Victory+Tunnel+Shimla',
      },
      {
        id: 'shimla-railway-station',
        name: 'Shimla Railway Station',
        distance: 'Approx. 1–1.5 km',
        icon: 'landmark',
        coordinates: { lat: 31.1025, lng: 77.1601 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Shimla+Railway+Station',
      },
      {
        id: 'annandale-ground',
        name: 'Annandale Ground',
        distance: 'Approx. 1.6 km',
        icon: 'trek',
        coordinates: { lat: 31.1111, lng: 77.1593 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Annandale+Ground+Shimla',
      },
      {
        id: 'the-ridge',
        name: 'The Ridge, Shimla',
        distance: 'Approx. 2 km',
        icon: 'trek',
        coordinates: { lat: 31.1048, lng: 77.1751 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=The+Ridge+Shimla',
      },
      {
        id: 'christ-church',
        name: 'Christ Church',
        distance: 'Ridge / Mall Road',
        icon: 'temple',
        coordinates: { lat: 31.104, lng: 77.176 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Christ+Church+Shimla',
      },
      {
        id: 'mall-road',
        name: 'Mall Road',
        distance: 'Central Shimla',
        icon: 'landmark',
        coordinates: { lat: 31.105, lng: 77.172 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Mall+Road+Shimla',
      },
      {
        id: 'jakhu-temple',
        name: 'Jakhu Temple',
        distance: 'Approx. 3.9 km',
        icon: 'temple',
        coordinates: { lat: 31.1006, lng: 77.1856 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Jakhu+Temple+Shimla',
      },
      {
        id: 'viceregal-lodge',
        name: 'Viceregal Lodge / Rashtrapati Niwas',
        distance: 'Observatory Hill',
        icon: 'landmark',
        coordinates: { lat: 31.114, lng: 77.143 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Viceregal+Lodge+Shimla',
      },
      {
        id: 'kali-bari-temple',
        name: 'Kali Bari Temple',
        distance: 'Near Central Shimla',
        icon: 'temple',
        coordinates: { lat: 31.106, lng: 77.167 },
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Kali+Bari+Temple+Shimla',
      },
    ],
    rules: [
      {
        text: 'Smoking is strictly prohibited inside the hostel.',
        icon: 'smoking',
      },
      {
        text: 'Maintain cleanliness in dormitories and common areas.',
        icon: 'clean',
      },
      {
        text: 'Respect fellow guests and their privacy.',
        icon: 'respect',
      },
      {
        text: 'Keep noise levels low, especially during nighttime.',
        icon: 'quiet',
      },
      {
        text: 'Do not disturb other guests.',
        icon: 'disturb',
      },
      {
        text: 'Unauthorized visitors are not permitted inside guest rooms.',
        icon: 'visitors',
      },
      {
        text: 'Avoid damaging hostel property and furniture.',
        icon: 'property',
      },
      {
        text: 'Follow staff instructions and hostel safety guidelines.',
        icon: 'safety',
      },
      {
        text: 'Keep personal belongings secure.',
        icon: 'belongings',
      },
      {
        text: 'Maintain cleanliness in shared facilities.',
        icon: 'shared',
      },
    ],
    checkInPolicy: {
      checkIn: '2:00 PM',
      checkOut: '11:00 AM',
      earlyLateNote:
        'Arriving early or need a little extra time after check-out? Guests may use the common area, subject to availability and management approval.',
    },
    identificationItems: [
      { document: 'Aadhaar Card', purpose: 'Address Proof' },
      { document: 'PAN Card', purpose: 'Identity Proof' },
      { document: 'Driving Licence', purpose: 'Identity Proof' },
    ],
    minimumAge: 18,
    cancellationPolicy: {
      onlineText:
        "For bookings made through online booking platforms such as Booking.com or Agoda, cancellation and refund terms are governed by the respective platform's policies and the specific booking conditions displayed at the time of reservation.",
      directText:
        'For direct bookings, please contact hostel management to confirm the applicable cancellation and refund terms before confirming your stay.',
    },
    contacts: [
      {
        role: 'ZUZU Hostels Shimla',
        name: 'Ayush',
        phoneDisplay: '+91 76500 50010',
        phoneHref: 'tel:+917650050010',
      },
    ],
    hasDirectBooking: true,
    directBookingPhone: 'tel:+917650050010',
    directBookingCallLabel: 'Call the Hostel',
    directBookingWhatsappUrl: 'https://wa.me/917650050010',
    bookingLinks: [
      {
        platform: 'Booking.com',
        label: 'Book on Booking.com',
        url: 'https://www.booking.com/hotel/in/onthego-hostel.html',
      },
      {
        platform: 'Agoda',
        label: 'Book on Agoda',
        url: 'https://www.agoda.com/en-in/zu-zu-hostel/hotel/shimla-in.html',
      },
    ],
  },
  {
    slug: 'dharamshala',
    number: '02',
    name: 'ZUZU Dharamshala',
    branchTitle: 'ZUZU Hostels Dharamshala',
    location: 'Dharamshala, Himachal Pradesh',
    branchLocation: 'McLeod Ganj / Bhagsunag area, Dharamshala, Himachal Pradesh',
    shortDescription:
      'Experience the beauty of the Himalayas, enjoy a welcoming hostel atmosphere and make unforgettable memories.',
    branchDescription:
      'Experience the beauty of the Himalayas at ZUZU Hostels Dharamshala. Enjoy a comfortable and welcoming backpacker atmosphere, connect with fellow travellers and explore some of the most beautiful attractions around McLeod Ganj.',
    ctaLabel: 'Explore Dharamshala',
    heroImage: hostelFrontLookDharamshala,
    heroImageAlt: 'Exterior front view of ZUZU Hostels Dharamshala in McLeod Ganj',
    branchHeroImage: branchHeroCommonAreaDharamshala,
    branchHeroImageAlt: 'Common area at ZUZU Hostels Dharamshala in McLeod Ganj',
    isTemporaryImage: false,
    aboutPlaceholder:
      'Experience the beauty of the Himalayas at ZUZU Hostels Dharamshala. Enjoy a comfortable and welcoming backpacker atmosphere, connect with fellow travellers and explore some of the most beautiful attractions around McLeod Ganj.',
    aboutApprovedText:
      'Experience the beauty of the Himalayas at ZUZU Hostels Dharamshala. Enjoy a comfortable and welcoming backpacker atmosphere, connect with fellow travellers and explore some of the most beautiful attractions around McLeod Ganj.',
    rooms: [
      {
        id: 'dharamshala-multi-bed-dorm',
        name: 'Multi-Bed Dormitory',
        category: 'dormitory',
        description:
          'Enjoy an affordable and friendly shared stay, meet fellow travellers and experience the welcoming backpacker atmosphere of ZUZU Dharamshala.',
        priceRange: '₹350 – ₹600',
        image: dorm1Dharamshala,
        imageAlt: 'Multi-Bed Dormitory at ZUZU Hostels Dharamshala',
        images: [
          {
            src: dorm1Dharamshala,
            alt: 'Multi-Bed Dormitory at ZUZU Hostels Dharamshala',
          },
          {
            src: dorm2Dharamshala,
            alt: 'Shared dormitory interior at ZUZU Hostels Dharamshala',
          },
          {
            src: dorm3Dharamshala,
            alt: 'Bunk beds in Multi-Bed Dormitory at ZUZU Hostels Dharamshala',
          },
        ],
      },
      {
        id: 'dharamshala-economy',
        name: 'Economy Room',
        category: 'private',
        roomCount: 1,
        bedType: 'Double Bed',
        description:
          'A comfortable private space for travellers looking for a simple and relaxing stay.',
        priceRange: '₹1,200 – ₹1,300',
        image: economyRoomDharamshala,
        imageAlt: 'Economy Room at ZUZU Hostels Dharamshala',
        images: [
          {
            src: economyRoomDharamshala,
            alt: 'Economy Room at ZUZU Hostels Dharamshala',
          },
          {
            src: economyRoom2Dharamshala,
            alt: 'Economy Room interior view at ZUZU Hostels Dharamshala',
          },
          {
            src: economyRoom3Dharamshala,
            alt: 'Economy Room alternate angle at ZUZU Hostels Dharamshala',
          },
        ],
      },
      {
        id: 'dharamshala-deluxe',
        name: 'Deluxe Room',
        category: 'private',
        roomCount: 2,
        bedType: 'Double Bed',
        description:
          'Enjoy a more spacious and comfortable private stay at ZUZU Dharamshala.',
        priceRange: '₹1,300 – ₹1,500',
        image: deluxeRoomDharamshala,
        imageAlt: 'Deluxe Room at ZUZU Hostels Dharamshala',
        images: [
          {
            src: deluxeRoomDharamshala,
            alt: 'Deluxe Room at ZUZU Hostels Dharamshala',
          },
          {
            src: deluxeRoom2Dharamshala,
            alt: 'Deluxe Room alternate angle at ZUZU Hostels Dharamshala',
          },
        ],
      },
    ],
    amenities: [
      { id: 'dharamshala-wifi', label: 'Free Wi-Fi', icon: 'wifi', verified: true },
      { id: 'dharamshala-water-hot', label: 'Hot Water', icon: 'hotWater', verified: true },
      { id: 'dharamshala-toiletries', label: 'Toiletries', icon: 'toiletries', verified: true },
      { id: 'dharamshala-charging', label: 'Charging Points', icon: 'charging', verified: true },
      { id: 'dharamshala-lockers', label: 'Personal Lockers', icon: 'lockers', verified: true },
      { id: 'dharamshala-linen', label: 'Fresh Bed Linen', icon: 'linen', verified: true },
      { id: 'dharamshala-heater', label: 'Room Heater*', icon: 'heater', chargeable: true, verified: true },
      { id: 'dharamshala-luggage', label: 'Luggage Storage', icon: 'luggage', verified: true },
      { id: 'dharamshala-drinking', label: 'Drinking Water', icon: 'water', verified: true },
      { id: 'dharamshala-games', label: 'Indoor Games', icon: 'games', verified: true },
      { id: 'dharamshala-books', label: 'Books & Reading Corner', icon: 'books', verified: true },
      { id: 'dharamshala-lounge', label: 'Common Lounge', icon: 'lounge', verified: true },
    ],
    gallery: [
      {
        id: 'dharamshala-g1',
        label: 'Common Area',
        image: commonAreaDharamshala,
        alt: 'Common lounge area at ZUZU Hostels Dharamshala',
      },
      {
        id: 'dharamshala-g2',
        label: 'Multi-Bed Dormitory',
        image: dorm1Dharamshala,
        alt: 'Multi-Bed Dormitory interior at ZUZU Hostels Dharamshala',
      },
      {
        id: 'dharamshala-g3',
        label: 'Shared Dormitory',
        image: dorm2Dharamshala,
        alt: 'Shared dormitory at ZUZU Hostels Dharamshala',
      },
      {
        id: 'dharamshala-g4',
        label: 'Deluxe Room',
        image: deluxeRoomDharamshala,
        alt: 'Deluxe room at ZUZU Hostels Dharamshala',
      },
      {
        id: 'dharamshala-g5',
        label: 'Deluxe Room — Alternate View',
        image: deluxeRoom2Dharamshala,
        alt: 'Alternate view of deluxe room at ZUZU Hostels Dharamshala',
      },
    ],
    attractions: [
      {
        id: 'bhagsunag-temple',
        name: 'Bhagsunag Shiva Temple',
        distance: '450 metres',
        icon: 'temple',
        coordinates: { lat: 32.2443, lng: 76.3344 },
      },
      {
        id: 'bhagsu-waterfall',
        name: 'Bhagsu Waterfall',
        distance: '700 metres',
        icon: 'waterfall',
        coordinates: { lat: 32.2475, lng: 76.3384 },
      },
      {
        id: 'triund-trek',
        name: 'Triund Trek Starting Point',
        distance: '750 metres',
        icon: 'trek',
        coordinates: { lat: 32.2484, lng: 76.3365 },
      },
      {
        id: 'mcleod-ganj-chowk',
        name: 'McLeod Ganj Chowk',
        distance: '1.2 kilometres',
        icon: 'landmark',
        coordinates: { lat: 32.2386, lng: 76.3236 },
      },
    ],
    contacts: [
      {
        role: 'Property Owner',
        name: 'Anjali Verma',
        phoneDisplay: '+91 94182 91083',
        phoneHref: 'tel:+919418291083',
        image: ownerDharamshala,
        imageAlt: 'Anjali Verma, Property Owner of ZUZU Hostels Dharamshala',
      },
      {
        role: 'Property Manager',
        name: 'Sam Shergill',
        phoneDisplay: '+91 91 495 375 11',
        phoneHref: 'tel:+919149537511',
      },
    ],
    rules: [
      {
        text: 'Smoking is strictly prohibited inside the hostel.',
        icon: 'smoking',
      },
      {
        text: 'Maintain cleanliness in dormitories and common areas.',
        icon: 'clean',
      },
      {
        text: 'Respect fellow guests and their privacy.',
        icon: 'respect',
      },
      {
        text: 'Keep noise levels low, especially during nighttime.',
        icon: 'quiet',
      },
      {
        text: 'Do not disturb other guests.',
        icon: 'disturb',
      },
      {
        text: 'Unauthorized visitors are not permitted inside guest rooms.',
        icon: 'visitors',
      },
      {
        text: 'Avoid damaging hostel property and furniture.',
        icon: 'property',
      },
      {
        text: 'Follow staff instructions and hostel safety guidelines.',
        icon: 'safety',
      },
      {
        text: 'Keep personal belongings secure.',
        icon: 'belongings',
      },
      {
        text: 'Maintain cleanliness in shared facilities.',
        icon: 'shared',
      },
      {
        text: 'Alcohol and illegal substance policies follow the official management-approved hostel policy.',
        icon: 'policy',
      },
    ],
    checkInPolicy: {
      checkIn: '2:00 PM',
      checkOut: '11:00 AM',
      earlyLateNote:
        'Arriving early or need a little extra time after check-out? Guests may use the common area, subject to availability and management approval.',
    },
    identificationItems: [
      { document: 'Aadhaar Card', purpose: 'Address Proof' },
      { document: 'PAN Card', purpose: 'Identity Proof' },
      { document: 'Driving Licence', purpose: 'Identity Proof' },
    ],
    minimumAge: 18,
    cancellationPolicy: {
      onlineText:
        "For bookings made through online booking platforms such as Booking.com or Agoda, cancellation and refund terms are governed by the respective platform's policies and the specific booking conditions displayed at the time of reservation.",
      directText:
        'Guests making direct bookings should contact hostel management to confirm the applicable cancellation and refund terms before confirming their stay.',
    },
    hasDirectBooking: true,
    coordinates: { lat: 32.2443006, lng: 76.3304995 },
    googleMapsUrl: 'https://maps.app.goo.gl/3Fmp5izsPaZ3NVug7',
    bookingLinks: [
      {
        platform: 'Booking.com',
        label: 'Book on Booking.com',
        url: 'https://www.booking.com/hotel/in/zuzu-hostels-mcleodganj.html',
      },
      {
        platform: 'Agoda',
        label: 'Book on Agoda',
        url: 'https://www.agoda.com/en-in/zuzu-hostels-mcleodganj/hotel/dharamshala-in.html',
      },
    ],
  },
]

export function getBranchBySlug(slug: string): HostelBranch | undefined {
  return hostelBranches.find((branch) => branch.slug === slug)
}
