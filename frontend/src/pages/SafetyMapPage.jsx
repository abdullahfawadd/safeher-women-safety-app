/**
 * Map Page - Safety Map view
 */

import React from 'react'
import { motion } from 'framer-motion'
import SafetyMap from '@/components/SafetyMap'

export default function MapPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-white">Safety Map</h1>
        <p className="text-white/50 mt-1">View incident locations and safe zones in your area</p>
      </div>
      
      <SafetyMap />
    </motion.div>
  )
}
