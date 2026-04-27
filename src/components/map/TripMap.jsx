import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet default icon issue with bundlers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function createColorIcon(color) {
  return L.divIcon({
    className: '',
    html: `<div style="width:24px;height:24px;background:${color};border:3px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.4)"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14],
  })
}

function AutoFit({ positions }) {
  const map = useMap()
  useEffect(() => {
    if (positions.length === 0) return
    if (positions.length === 1) {
      map.setView(positions[0], 13)
    } else {
      map.fitBounds(positions, { padding: [40, 40] })
    }
  }, [positions.map(p => p.join(',')).join('|')])
  return null
}

export default function TripMap({ items, coverColor }) {
  const withCoords = items.filter(i => i.lat && i.lng)
  const positions = withCoords.map(i => [i.lat, i.lng])

  const defaultCenter = positions.length > 0 ? positions[0] : [36.5, 127.5]
  const color = coverColor || '#6c63ff'

  return (
    <div className="h-full w-full rounded-xl overflow-hidden border border-[#2d2d4a]">
      <MapContainer
        center={defaultCenter}
        zoom={positions.length > 0 ? 10 : 7}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {withCoords.map((item, idx) => (
          <Marker
            key={item.id}
            position={[item.lat, item.lng]}
            icon={createColorIcon(idx === 0 ? color : '#a78bfa')}
          >
            <Popup>
              <div className="min-w-32">
                <p className="font-semibold text-sm">{item.activity}</p>
                {item.place && <p className="text-xs text-gray-400 mt-0.5">{item.place}</p>}
                {item.time && <p className="text-xs text-gray-400">{item.time}{item.endTime ? ` ~ ${item.endTime}` : ''}</p>}
              </div>
            </Popup>
          </Marker>
        ))}

        {positions.length > 1 && (
          <Polyline
            positions={positions}
            color={color}
            weight={3}
            opacity={0.7}
            dashArray="6 8"
          />
        )}

        <AutoFit positions={positions} />
      </MapContainer>
    </div>
  )
}
