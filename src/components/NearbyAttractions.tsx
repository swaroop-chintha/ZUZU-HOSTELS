import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ExternalLink, MapPin } from 'lucide-react'
import type { GeoPoint, NearbyAttraction } from '../data/hostels'

interface NearbyAttractionsProps {
  attractions: NearbyAttraction[]
  hostelCoordinates?: GeoPoint
  hostelMapsUrl?: string
  branchName: string
  subtitle?: string
  note?: string
}

interface GoogleMapsWindow extends Window {
  google?: {
    maps?: any
  }
  __zuzuGoogleMapsPromise?: Promise<any>
}

function loadGoogleMaps(apiKey: string): Promise<any> {
  const win = window as GoogleMapsWindow
  if (win.google?.maps?.Map) {
    return Promise.resolve(win.google.maps)
  }
  if (win.__zuzuGoogleMapsPromise) {
    return win.__zuzuGoogleMapsPromise
  }

  win.__zuzuGoogleMapsPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-zuzu-gmaps="true"]',
    )
    if (existing) {
      existing.addEventListener('load', () => resolve(win.google?.maps))
      existing.addEventListener('error', () =>
        reject(new Error('Failed to load Google Maps')),
      )
      return
    }

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey,
    )}&v=weekly`
    script.async = true
    script.defer = true
    script.dataset.zuzuGmaps = 'true'
    script.onload = () => {
      if (win.google?.maps?.Map) {
        resolve(win.google.maps)
      } else {
        reject(new Error('Google Maps initialized without Map constructor'))
      }
    }
    script.onerror = () => reject(new Error('Failed to load Google Maps script'))
    document.head.appendChild(script)
  })

  return win.__zuzuGoogleMapsPromise
}

function buildInfoWindowContent(title: string, subtitle: string): HTMLDivElement {
  const wrapper = document.createElement('div')
  wrapper.style.fontFamily = "'Helvetica Regular', system-ui, sans-serif"
  wrapper.style.padding = '4px 6px'

  const heading = document.createElement('div')
  heading.style.fontSize = '13px'
  heading.style.fontWeight = '600'
  heading.style.color = '#1e325a'
  heading.textContent = title

  const sub = document.createElement('div')
  sub.style.fontSize = '12px'
  sub.style.color = '#5E6470'
  sub.style.marginTop = '2px'
  sub.textContent = subtitle

  wrapper.appendChild(heading)
  wrapper.appendChild(sub)
  return wrapper
}

export default function NearbyAttractions({
  attractions,
  hostelCoordinates,
  hostelMapsUrl,
  branchName,
  subtitle,
  note,
}: NearbyAttractionsProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<any>(null)
  const infoWindowRef = useRef<any>(null)
  const markersRef = useRef<Record<string, { marker: any; content: HTMLDivElement }>>({})
  const [selectedId, setSelectedId] = useState<string>('hostel')
  const [mapError, setMapError] = useState<string | null>(null)

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined

  useEffect(() => {
    if (!mapContainerRef.current || !hostelCoordinates) return
    if (!apiKey) {
      setMapError('Google Maps API key is missing.')
      return
    }

    let cancelled = false

    loadGoogleMaps(apiKey)
      .then((maps) => {
        if (cancelled || !mapContainerRef.current) return

        const map = new maps.Map(mapContainerRef.current, {
          center: hostelCoordinates,
          zoom: 15,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
          scrollwheel: false,
          styles: [
            {
              featureType: 'poi.business',
              stylers: [{ visibility: 'off' }],
            },
            {
              featureType: 'transit',
              stylers: [{ visibility: 'simplified' }],
            },
          ],
        })

        const infoWindow = new maps.InfoWindow()
        const bounds = new maps.LatLngBounds()

        const hostelContent = buildInfoWindowContent(
          branchName,
          'Hostel Location',
        )

        const hostelMarker = new maps.Marker({
          position: hostelCoordinates,
          map,
          title: branchName,
          zIndex: 1000,
          label: {
            text: 'Z',
            color: '#ffffff',
            fontSize: '12px',
            fontWeight: '600',
          },
          icon: {
            path: maps.SymbolPath.CIRCLE,
            scale: 16,
            fillColor: '#1e325a',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2.5,
          },
        })

        hostelMarker.addListener('click', () => {
          setSelectedId('hostel')
          infoWindow.setContent(hostelContent)
          infoWindow.open(map, hostelMarker)
        })

        markersRef.current['hostel'] = {
          marker: hostelMarker,
          content: hostelContent,
        }
        bounds.extend(hostelCoordinates)

        attractions.forEach((place, idx) => {
          if (!place.coordinates) return

          const content = buildInfoWindowContent(
            place.name,
            `${place.distance} from hostel`,
          )

          const marker = new maps.Marker({
            position: place.coordinates,
            map,
            title: place.name,
            label: {
              text: String(idx + 1),
              color: '#1e325a',
              fontSize: '12px',
              fontWeight: '600',
            },
            icon: {
              path: maps.SymbolPath.CIRCLE,
              scale: 14,
              fillColor: '#ffffff',
              fillOpacity: 1,
              strokeColor: '#1e325a',
              strokeWeight: 2,
            },
          })

          marker.addListener('click', () => {
            setSelectedId(place.id)
            infoWindow.setContent(content)
            infoWindow.open(map, marker)
          })

          markersRef.current[place.id] = { marker, content }
          bounds.extend(place.coordinates)
        })

        if (attractions.some((a) => a.coordinates)) {
          map.fitBounds(bounds, 56)
        }

        infoWindow.setContent(hostelContent)
        infoWindow.open(map, hostelMarker)

        mapRef.current = map
        infoWindowRef.current = infoWindow
      })
      .catch(() => {
        if (!cancelled) {
          setMapError('Unable to load Google Maps right now.')
        }
      })

    return () => {
      cancelled = true
      mapRef.current = null
      infoWindowRef.current = null
      markersRef.current = {}
    }
  }, [apiKey, attractions, branchName, hostelCoordinates])

  const focusMarker = (id: string, coords?: GeoPoint) => {
    setSelectedId(id)
    const map = mapRef.current
    const infoWindow = infoWindowRef.current
    const entry = markersRef.current[id]
    if (!map || !infoWindow || !entry || !coords) return
    map.panTo(coords)
    map.setZoom(16)
    infoWindow.setContent(entry.content)
    infoWindow.open(map, entry.marker)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs uppercase tracking-widest text-[rgba(30,50,90,0.6)]">
            Nearby
          </span>
          <h2 className="text-3xl md:text-4xl font-normal text-[rgba(30,50,90,0.95)] tracking-tight">
            Explore Around ZUZU
          </h2>
          {subtitle && (
            <p className="text-sm md:text-base text-[#5E6470]">{subtitle}</p>
          )}
        </div>

        {hostelMapsUrl && (
          <a
            href={hostelMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 w-fit bg-white border border-[rgba(30,50,90,0.12)] text-[rgba(30,50,90,0.9)] rounded-full pl-5 pr-2 py-2 text-xs md:text-sm hover:bg-[rgba(30,50,90,0.04)] transition-colors shrink-0"
          >
            <span>Open {branchName} on Maps</span>
            <span className="bg-[rgba(30,50,90,0.08)] p-1.5 rounded-full flex items-center justify-center">
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        )}
      </div>

      <div className="bg-white/80 backdrop-blur-sm border border-[rgba(30,50,90,0.08)] rounded-[2rem] p-3 md:p-4 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5 items-stretch">
        {/* Left Half: Google Map with Marked Pins */}
        <div className="relative w-full h-[320px] sm:h-[360px] lg:h-full lg:min-h-[380px] rounded-[1.5rem] overflow-hidden bg-[#e5e7ec]">
          {mapError ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center text-sm text-[#5E6470]">
              <MapPin className="w-6 h-6 text-[rgba(30,50,90,0.6)]" />
              <span>{mapError}</span>
            </div>
          ) : (
            <div ref={mapContainerRef} className="w-full h-full" />
          )}
        </div>

        {/* Right Half: Interactive Places List */}
        <div
          className={`flex flex-col gap-2.5 p-1 md:p-2 ${
            attractions.length > 5
              ? 'max-h-[420px] overflow-y-auto pr-2'
              : 'justify-center'
          }`}
        >
          {hostelCoordinates && (
            <button
              type="button"
              onClick={() => focusMarker('hostel', hostelCoordinates)}
              className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-[1.25rem] text-left transition-colors cursor-pointer ${
                selectedId === 'hostel'
                  ? 'bg-[rgba(30,50,90,0.95)] text-white'
                  : 'bg-[#f0f0f0] text-[rgba(30,50,90,0.92)] hover:bg-[rgba(30,50,90,0.08)]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    selectedId === 'hostel'
                      ? 'bg-white/20 text-white'
                      : 'bg-[rgba(30,50,90,0.9)] text-white'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm md:text-base font-normal truncate">
                    {branchName}
                  </span>
                  <span
                    className={`text-[11px] ${
                      selectedId === 'hostel' ? 'text-white/70' : 'text-[#5E6470]'
                    }`}
                  >
                    Hostel Location
                  </span>
                </div>
              </div>
              <span
                className={`text-xs shrink-0 ${
                  selectedId === 'hostel' ? 'text-white/80' : 'text-[#5E6470]'
                }`}
              >
                Start
              </span>
            </button>
          )}

          {attractions.map((place, idx) => (
            <button
              key={place.id}
              type="button"
              onClick={() => focusMarker(place.id, place.coordinates)}
              className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-[1.25rem] text-left transition-colors cursor-pointer ${
                selectedId === place.id
                  ? 'bg-[rgba(30,50,90,0.95)] text-white'
                  : 'bg-[#f0f0f0] text-[rgba(30,50,90,0.92)] hover:bg-[rgba(30,50,90,0.08)]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-8 h-8 rounded-full text-xs flex items-center justify-center shrink-0 ${
                    selectedId === place.id
                      ? 'bg-white/20 text-white'
                      : 'bg-white text-[rgba(30,50,90,0.9)] border border-[rgba(30,50,90,0.1)]'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="text-sm md:text-base font-normal truncate">
                  {place.name}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`text-xs md:text-sm ${
                    selectedId === place.id ? 'text-white/80' : 'text-[#5E6470]'
                  }`}
                >
                  {place.distance}
                </span>
                {place.mapsUrl && (
                  <a
                    href={place.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`View ${place.name} on Google Maps`}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                      selectedId === place.id
                        ? 'bg-white/20 text-white hover:bg-white/30'
                        : 'bg-white text-[rgba(30,50,90,0.75)] hover:text-[rgba(30,50,90,1)]'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {note && <p className="text-xs text-[#5E6470]">{note}</p>}
    </motion.section>
  )
}
