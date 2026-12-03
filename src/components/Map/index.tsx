'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

const centro: [number, number] = [-23.5505, -46.6333]

export default function Map() {
  const [mounted, setMounted] = useState(false)
  const [icone, setIcone] = useState<L.Icon | undefined>(undefined)

  useEffect(() => {
    setIcone(
      L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41]
      })
    )
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div style={{ height: '290px', width: '474px', borderRadius: '12px' }} />
  }

  return (
    <MapContainer
      center={centro}
      zoom={12}
      style={{ height: '290px', width: '474px', borderRadius: '12px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={centro} icon={icone}>
        <Popup>São Paulo</Popup>
      </Marker>
    </MapContainer>
  )
}
