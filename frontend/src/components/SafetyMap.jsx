/**
 * Safety Map Component
 * Interactive map showing incident locations and safety zones
 */

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, AlertTriangle, Eye, Shield, Filter, Layers, RefreshCw } from 'lucide-react'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { cn } from '@/lib/utils'

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom marker icons
const createIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 32px;
        height: 32px;
        background: linear-gradient(135deg, ${color}, ${color}88);
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 4px 12px ${color}66;
      ">
        <div style="
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(45deg);
          width: 10px;
          height: 10px;
          background: white;
          border-radius: 50%;
        "></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
}

const icons = {
  emergency: createIcon('#ef4444'),
  harassment: createIcon('#f59e0b'),
  stalking: createIcon('#8b5cf6'),
  threat: createIcon('#ec4899'),
  safe: createIcon('#22c55e'),
  other: createIcon('#6b7280'),
}

// Mock incident data
const mockIncidents = [
  { id: 1, type: 'emergency', lat: 31.5204, lng: 74.3587, title: 'Emergency Alert', time: '2 hours ago', status: 'resolved' },
  { id: 2, type: 'harassment', lat: 31.5150, lng: 74.3450, title: 'Harassment Report', time: '5 hours ago', status: 'in_review' },
  { id: 3, type: 'stalking', lat: 31.5280, lng: 74.3650, title: 'Stalking Incident', time: '1 day ago', status: 'reported' },
  { id: 4, type: 'threat', lat: 31.5100, lng: 74.3700, title: 'Threat Received', time: '2 days ago', status: 'resolved' },
  { id: 5, type: 'safe', lat: 31.5250, lng: 74.3500, title: 'Safe Zone', time: 'Always', status: 'active' },
]

// Safe zones
const safeZones = [
  { id: 1, lat: 31.5204, lng: 74.3587, radius: 500, name: 'Police Station' },
  { id: 2, lat: 31.5150, lng: 74.3520, radius: 400, name: 'Hospital' },
  { id: 3, lat: 31.5300, lng: 74.3600, radius: 300, name: 'Community Center' },
]

// Map controller component
function MapController({ center }) {
  const map = useMap()
  useEffect(() => {
    if (center) {
      map.setView(center, 14)
    }
  }, [center, map])
  return null
}

export default function SafetyMap({ compact = false }) {
  const [incidents, setIncidents] = useState(mockIncidents)
  const [showHeatmap, setShowHeatmap] = useState(true)
  const [showSafeZones, setShowSafeZones] = useState(true)
  const [selectedType, setSelectedType] = useState('all')
  const [isLoading, setIsLoading] = useState(false)
  const [center] = useState([31.5204, 74.3587]) // Lahore, Pakistan

  const incidentTypes = [
    { value: 'all', label: 'All Types', color: 'white' },
    { value: 'emergency', label: 'Emergency', color: '#ef4444' },
    { value: 'harassment', label: 'Harassment', color: '#f59e0b' },
    { value: 'stalking', label: 'Stalking', color: '#8b5cf6' },
    { value: 'threat', label: 'Threat', color: '#ec4899' },
  ]

  const filteredIncidents = selectedType === 'all' 
    ? incidents 
    : incidents.filter(i => i.type === selectedType)

  const refresh = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 1000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative rounded-3xl overflow-hidden",
        "bg-gradient-to-br from-[#1a1a2e] via-[#16162a] to-[#0f0f1a]",
        "border border-white/10 shadow-2xl",
        compact ? "h-[400px]" : "h-[600px]"
      )}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-[1000] p-4 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/90 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">Safety Map</h3>
              <p className="text-xs text-white/40">{filteredIncidents.length} incidents nearby</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowSafeZones(!showSafeZones)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all",
                showSafeZones 
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                  : "bg-white/5 text-white/60 border border-white/10"
              )}
            >
              <Shield className="w-4 h-4" />
              Safe Zones
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={refresh}
              className="p-2 rounded-xl bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"
            >
              <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
            </motion.button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
          {incidentTypes.map((type) => (
            <motion.button
              key={type.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedType(type.value)}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border",
                selectedType === type.value
                  ? "bg-white/10 text-white border-white/30"
                  : "bg-white/5 text-white/50 border-white/5 hover:text-white"
              )}
            >
              <span 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: type.color }}
              />
              {type.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Map */}
      <MapContainer
        center={center}
        zoom={14}
        className="h-full w-full"
        style={{ background: '#0a0a0f' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        
        <MapController center={center} />

        {/* Safe zones */}
        {showSafeZones && safeZones.map((zone) => (
          <Circle
            key={zone.id}
            center={[zone.lat, zone.lng]}
            radius={zone.radius}
            pathOptions={{
              color: '#22c55e',
              fillColor: '#22c55e',
              fillOpacity: 0.15,
              weight: 2,
            }}
          >
            <Popup>
              <div className="text-center p-2">
                <Shield className="w-6 h-6 text-green-500 mx-auto mb-1" />
                <p className="font-bold text-gray-800">{zone.name}</p>
                <p className="text-xs text-gray-500">Safe Zone</p>
              </div>
            </Popup>
          </Circle>
        ))}

        {/* Incident markers */}
        {filteredIncidents.map((incident) => (
          <Marker
            key={incident.id}
            position={[incident.lat, incident.lng]}
            icon={icons[incident.type] || icons.other}
          >
            <Popup>
              <div className="p-2 min-w-[150px]">
                <div className="flex items-center gap-2 mb-2">
                  {incident.type === 'emergency' && <AlertTriangle className="w-5 h-5 text-red-500" />}
                  {incident.type === 'harassment' && <AlertTriangle className="w-5 h-5 text-amber-500" />}
                  {incident.type === 'stalking' && <Eye className="w-5 h-5 text-violet-500" />}
                  {incident.type === 'threat' && <AlertTriangle className="w-5 h-5 text-pink-500" />}
                  {incident.type === 'safe' && <Shield className="w-5 h-5 text-green-500" />}
                  <span className="font-bold text-gray-800">{incident.title}</span>
                </div>
                <p className="text-xs text-gray-500">{incident.time}</p>
                <span className={cn(
                  "inline-block mt-2 px-2 py-0.5 rounded-full text-xs font-medium",
                  incident.status === 'resolved' && "bg-green-100 text-green-700",
                  incident.status === 'in_review' && "bg-blue-100 text-blue-700",
                  incident.status === 'reported' && "bg-yellow-100 text-yellow-700",
                  incident.status === 'active' && "bg-green-100 text-green-700"
                )}>
                  {incident.status.replace('_', ' ')}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 z-[1000] p-3 rounded-2xl bg-[#0a0a0f]/90 backdrop-blur-xl border border-white/10">
        <p className="text-xs text-white/40 mb-2 font-medium">Legend</p>
        <div className="space-y-1.5">
          {incidentTypes.slice(1).map((type) => (
            <div key={type.value} className="flex items-center gap-2 text-xs text-white/60">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
              {type.label}
            </div>
          ))}
          <div className="flex items-center gap-2 text-xs text-white/60">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            Safe Zone
          </div>
        </div>
      </div>
    </motion.div>
  )
}
