'use client'

import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet'
import { directionsUrl, FACILITY_META, type Facility, type Position } from '@/lib/facilities'

type MapInnerProps = {
  facilities: Facility[]
  position: Position | null
}

/** Leva o mapa até a pessoa quando ela informa a localização. */
function FlyTo({ position }: { position: Position | null }) {
  const map = useMap()
  useEffect(() => {
    if (position) map.setView([position.lat, position.lng], 14)
  }, [map, position])
  return null
}

export default function MapInner({ facilities, position }: MapInnerProps) {
  return (
    <MapContainer
      center={[-7.15, -34.865]}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full w-full"
      style={{ background: 'var(--muted)' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyTo position={position} />
      {position && (
        <CircleMarker
          center={[position.lat, position.lng]}
          radius={8}
          pathOptions={{ color: '#ffffff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }}
        >
          <Tooltip>Você está aqui</Tooltip>
        </CircleMarker>
      )}
      {facilities.map((f) => {
        if (f.lat === null || f.lng === null) return null
        const meta = FACILITY_META[f.type]
        return (
          <CircleMarker
            key={f.id}
            center={[f.lat, f.lng]}
            radius={f.type === 'emergencia' ? 10 : 7}
            pathOptions={{ color: '#ffffff', weight: 2, fillColor: meta.color, fillOpacity: 1 }}
          >
            <Tooltip>{f.name}</Tooltip>
            <Popup>
              <div style={{ minWidth: 180 }}>
                <strong>{f.name}</strong>
                <div style={{ color: meta.color, fontWeight: 600, fontSize: 12 }}>
                  {meta.label}
                  {f.note ? ` · ${f.note}` : ''}
                </div>
                <div style={{ fontSize: 12, marginTop: 4 }}>{f.address}</div>
                {f.phone && <div style={{ fontSize: 12 }}>Tel.: {f.phone}</div>}
                <div style={{ fontSize: 12 }}>{f.hours}</div>
                <a href={directionsUrl(f)} target="_blank" rel="noopener noreferrer">
                  Como chegar
                </a>
              </div>
            </Popup>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
