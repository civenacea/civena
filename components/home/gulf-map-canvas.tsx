'use client'

import { useEffect, useMemo } from 'react'
import L from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { RegionalMarket } from '@/lib/content/types'

type GulfMapCanvasProps = {
  market: RegionalMarket
}

function MapBehaviour({ market }: { market: RegionalMarket }) {
  const map = useMap()

  useEffect(() => {
    const timer = window.setTimeout(() => map.invalidateSize(), 250)
    return () => window.clearTimeout(timer)
  }, [map])

  useEffect(() => {
    map.flyTo([market.map.lat, market.map.lng], market.map.zoom, { duration: 1.15 })
  }, [map, market.map.lat, market.map.lng, market.map.zoom])

  return null
}

function pinIcon(kind: 'capital' | 'hub') {
  return L.divIcon({
    className: 'civena-icon',
    html: `<span class="civena-pin${kind === 'hub' ? ' civena-pin--hub' : ''}"></span>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
  })
}

export function GulfMapCanvas({ market }: GulfMapCanvasProps) {
  const hubIcon = useMemo(() => pinIcon('hub'), [])
  const capitalIcon = useMemo(() => pinIcon('capital'), [])

  return (
    <MapContainer
      center={[27.1, 52.4]}
      zoom={5}
      minZoom={4}
      maxZoom={9}
      scrollWheelZoom={false}
      className="civena-map h-full w-full"
      aria-label={`Interactive map of ${market.name} showing the capital and key energy hubs`}
    >
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        attribution="Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community"
      />
      <MapBehaviour market={market} />
      {market.map.pins.map((pin) => (
        <Marker
          key={`${market.slug}-${pin.label}`}
          position={[pin.lat, pin.lng]}
          icon={pin.kind === 'capital' ? capitalIcon : hubIcon}
        >
          <Popup>
            <strong className="font-display text-[13px] tracking-tight text-gold">{pin.label}</strong>
            <br />
            <span className="text-background/75">
              {market.name} · {pin.kind === 'capital' ? 'National capital' : 'Energy hub'}
            </span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
