'use client'

import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip } from 'react-leaflet'
import {
  FACILITIES,
  FACILITY_META,
  type FacilityType,
} from '@/lib/facilities'

type MapInnerProps = {
  activeTypes: FacilityType[]
}

export default function MapInner({ activeTypes }: MapInnerProps) {
  const visible = FACILITIES.filter((f) => activeTypes.includes(f.type))

  return (
    <MapContainer
      center={[-23.5615, -46.6559]}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full w-full"
      style={{ background: 'var(--muted)' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {visible.map((f) => {
        const meta = FACILITY_META[f.type]
        return (
          <CircleMarker
            key={f.id}
            center={[f.lat, f.lng]}
            radius={9}
            pathOptions={{
              color: '#ffffff',
              weight: 2.5,
              fillColor: meta.color,
              fillOpacity: 1,
            }}
          >
            <Tooltip>{f.name}</Tooltip>
            <Popup>
              <div style={{ minWidth: 180 }}>
                <strong>{f.name}</strong>
                <div style={{ color: meta.color, fontWeight: 600, fontSize: 12 }}>
                  {meta.label}
                </div>
                <div style={{ fontSize: 12, marginTop: 4 }}>{f.address}</div>
                <div style={{ fontSize: 12 }}>Tel.: {f.phone}</div>
                <div style={{ fontSize: 12 }}>Horário: {f.hours}</div>
              </div>
            </Popup>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
