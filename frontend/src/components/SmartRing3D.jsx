/**
 * 3D Smart Ring Component
 * Samsung Galaxy Ring inspired design with stunning animations
 */

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Battery, BatteryFull, BatteryMedium, BatteryLow,
  Bluetooth, BluetoothOff, Zap, Circle, Vibrate, 
  Fingerprint, Heart, Activity
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/components/ui/toast-provider'
import { simulateRingTrigger, getRingStatus, connectRing } from '@/lib/api'
import { cn } from '@/lib/utils'

export default function SmartRing3D({ onTrigger, compact = false }) {
  const [isConnected, setIsConnected] = useState(true)
  const [battery, setBattery] = useState(85)
  const [isActivating, setIsActivating] = useState(false)
  const [activationType, setActivationType] = useState(null)
  const [heartRate, setHeartRate] = useState(72)
  const [rotateY, setRotateY] = useState(0)
  const ringRef = useRef(null)

  const { location } = useAuth()
  const { toast } = useToast()

  // Simulate heart rate changes
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(prev => Math.max(65, Math.min(85, prev + (Math.random() - 0.5) * 4)))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Auto rotate ring
  useEffect(() => {
    if (!isActivating) {
      const interval = setInterval(() => {
        setRotateY(prev => (prev + 0.5) % 360)
      }, 50)
      return () => clearInterval(interval)
    }
  }, [isActivating])

  // Fetch ring status
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const status = await getRingStatus()
        setIsConnected(status.connected)
        setBattery(Math.round(status.battery))
      } catch (error) {
        console.warn('Failed to fetch ring status:', error)
      }
    }
    fetchStatus()
    const interval = setInterval(fetchStatus, 30000)
    return () => clearInterval(interval)
  }, [])

  const toggleConnection = async () => {
    try {
      const result = await connectRing(!isConnected)
      setIsConnected(result.ringState.connected)
      toast.info(
        result.ringState.connected ? 'Ring Connected' : 'Ring Disconnected',
        result.ringState.connected ? 'SafeRing is now active' : 'Ring disconnected'
      )
    } catch (error) {
      toast.error('Connection Failed', 'Unable to change connection status')
    }
  }

  const handleTrigger = async (type) => {
    if (!isConnected) {
      toast.warning('Ring Not Connected', 'Please connect your ring first')
      return
    }

    setIsActivating(true)
    setActivationType(type)

    try {
      const result = await simulateRingTrigger(type, location)
      toast.success('Emergency Alert Sent!', `Triggered via ${type.replace('_', ' ')}`)
      if (onTrigger) onTrigger(result.incident)
    } catch (error) {
      toast.error('Trigger Failed', 'Unable to process ring trigger')
    } finally {
      setTimeout(() => {
        setIsActivating(false)
        setActivationType(null)
      }, 2000)
    }
  }

  const getBatteryIcon = () => {
    if (battery > 60) return <BatteryFull className="w-4 h-4" />
    if (battery > 30) return <BatteryMedium className="w-4 h-4" />
    return <BatteryLow className="w-4 h-4" />
  }

  const getBatteryColor = () => {
    if (battery > 60) return 'text-emerald-400'
    if (battery > 30) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative rounded-3xl overflow-hidden",
        "bg-gradient-to-br from-[#1a1a2e] via-[#16162a] to-[#0f0f1a]",
        "border border-white/10 shadow-2xl",
        compact ? "p-4" : "p-6"
      )}
    >
      {/* Animated background effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-conic from-pink-500/20 via-transparent to-violet-500/20 blur-3xl"
        />
        {isActivating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="absolute inset-0 bg-red-500/20"
          />
        )}
      </div>

      {/* Header */}
      <div className="relative flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
            <Circle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white">SafeRing</h3>
            <p className="text-xs text-white/40">Galaxy Edition</p>
          </div>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border",
            isConnected 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
              : "bg-red-500/10 text-red-400 border-red-500/30"
          )}
        >
          {isConnected ? <Bluetooth className="w-3 h-3" /> : <BluetoothOff className="w-3 h-3" />}
          {isConnected ? 'Connected' : 'Disconnected'}
        </motion.div>
      </div>

      {/* 3D Ring Visualization */}
      <div className="relative flex justify-center items-center py-8" style={{ perspective: '1000px' }}>
        {/* Glow effects */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={isActivating ? { scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] } : { scale: 1 }}
            transition={{ duration: 0.5, repeat: isActivating ? Infinity : 0 }}
            className={cn(
              "w-48 h-48 rounded-full blur-3xl",
              isActivating ? "bg-red-500/40" : "bg-gradient-to-br from-pink-500/20 to-violet-500/20"
            )}
          />
        </div>

        {/* 3D Ring */}
        <motion.div
          ref={ringRef}
          animate={{ rotateY: isActivating ? [0, 360] : rotateY }}
          transition={isActivating ? { duration: 1, repeat: Infinity, ease: "linear" } : { duration: 0 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-44 h-44"
        >
          {/* Ring SVG */}
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
            <defs>
              {/* Main ring gradient - Titanium look */}
              <linearGradient id="ringMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3a3a4a" />
                <stop offset="25%" stopColor="#5a5a6a" />
                <stop offset="50%" stopColor="#2a2a3a" />
                <stop offset="75%" stopColor="#4a4a5a" />
                <stop offset="100%" stopColor="#2a2a3a" />
              </linearGradient>
              
              {/* Inner glow */}
              <linearGradient id="innerGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isActivating ? "#ef4444" : "#ec4899"} stopOpacity="0.8" />
                <stop offset="50%" stopColor={isActivating ? "#dc2626" : "#8b5cf6"} stopOpacity="0.6" />
                <stop offset="100%" stopColor={isActivating ? "#b91c1c" : "#6366f1"} stopOpacity="0.8" />
              </linearGradient>

              {/* Outer glow filter */}
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Inner shadow */}
              <filter id="innerShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
                <feOffset dx="2" dy="2" />
                <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" />
                <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0" />
                <feComposite in2="SourceGraphic" operator="over" />
              </filter>
            </defs>

            {/* Outer ring */}
            <circle
              cx="100" cy="100" r="85"
              fill="none"
              stroke="url(#ringMetal)"
              strokeWidth="18"
              filter="url(#innerShadow)"
            />

            {/* Inner glowing ring */}
            <motion.circle
              cx="100" cy="100" r="85"
              fill="none"
              stroke="url(#innerGlow)"
              strokeWidth="2"
              filter="url(#glow)"
              animate={isActivating ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.8 }}
              transition={{ duration: 0.5, repeat: isActivating ? Infinity : 0 }}
            />

            {/* Highlight reflection */}
            <ellipse
              cx="100" cy="60"
              rx="40" ry="15"
              fill="white"
              opacity="0.1"
            />

            {/* LED Indicator */}
            <motion.circle
              cx="100" cy="22"
              r="6"
              fill={isConnected ? (isActivating ? "#ef4444" : "#22c55e") : "#6b7280"}
              filter="url(#glow)"
              animate={isActivating ? { opacity: [1, 0.3, 1], scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3, repeat: isActivating ? Infinity : 0 }}
            />

            {/* Inner details - sensor array */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <motion.circle
                key={i}
                cx={100 + 65 * Math.cos((angle * Math.PI) / 180)}
                cy={100 + 65 * Math.sin((angle * Math.PI) / 180)}
                r="2"
                fill={isConnected ? "#22c55e" : "#6b7280"}
                opacity={0.6}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {isActivating ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-red-400"
              >
                <Vibrate className="w-8 h-8 mx-auto mb-1" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {activationType?.replace('_', ' ')}
                </span>
              </motion.div>
            ) : (
              <>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-pink-400"
                >
                  <Heart className="w-6 h-6" />
                </motion.div>
                <span className="text-2xl font-bold text-white mt-1">{Math.round(heartRate)}</span>
                <span className="text-xs text-white/40">BPM</span>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="relative grid grid-cols-3 gap-3 mb-4">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center p-3 rounded-2xl bg-white/5 border border-white/5"
        >
          <div className={cn("flex items-center gap-1", getBatteryColor())}>
            {getBatteryIcon()}
            <span className="font-bold">{battery}%</span>
          </div>
          <span className="text-xs text-white/40 mt-1">Battery</span>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center p-3 rounded-2xl bg-white/5 border border-white/5"
        >
          <div className="flex items-center gap-1 text-violet-400">
            <Activity className="w-4 h-4" />
            <span className="font-bold">Active</span>
          </div>
          <span className="text-xs text-white/40 mt-1">Status</span>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex flex-col items-center p-3 rounded-2xl bg-white/5 border border-white/5"
        >
          <div className="flex items-center gap-1 text-emerald-400">
            <Fingerprint className="w-4 h-4" />
            <span className="font-bold">Ready</span>
          </div>
          <span className="text-xs text-white/40 mt-1">Touch</span>
        </motion.div>
      </div>

      {/* Action buttons */}
      <div className="relative grid grid-cols-2 gap-3 mb-3">
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleTrigger('double_tap')}
          disabled={!isConnected || isActivating}
          className={cn(
            "flex items-center justify-center gap-2 p-4 rounded-2xl font-medium transition-all",
            "bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30",
            "text-amber-400 hover:shadow-lg hover:shadow-amber-500/20",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          <Zap className="w-5 h-5" />
          <span>Double Tap</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleTrigger('long_press')}
          disabled={!isConnected || isActivating}
          className={cn(
            "flex items-center justify-center gap-2 p-4 rounded-2xl font-medium transition-all",
            "bg-gradient-to-br from-pink-500/20 to-rose-500/10 border border-pink-500/30",
            "text-pink-400 hover:shadow-lg hover:shadow-pink-500/20",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          <Circle className="w-5 h-5" />
          <span>Long Press</span>
        </motion.button>
      </div>

      {/* Connect button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={toggleConnection}
        className={cn(
          "w-full flex items-center justify-center gap-2 p-4 rounded-2xl font-medium transition-all",
          isConnected 
            ? "bg-white/5 border border-white/10 text-white/60 hover:bg-white/10" 
            : "bg-gradient-to-r from-pink-500 to-violet-500 text-white shadow-lg shadow-pink-500/30"
        )}
      >
        {isConnected ? (
          <>
            <BluetoothOff className="w-5 h-5" />
            Disconnect Ring
          </>
        ) : (
          <>
            <Bluetooth className="w-5 h-5" />
            Connect Ring
          </>
        )}
      </motion.button>

      {/* Footer info */}
      <p className="relative text-center text-xs text-white/30 mt-4">
        Prototype simulation • BLE connection simulated
      </p>
    </motion.div>
  )
}
