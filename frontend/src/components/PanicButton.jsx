/**
 * Panic Button Component
 * 
 * Large, animated emergency trigger button with visual feedback.
 * Features:
 * - Pulsing/glowing animation
 * - Haptic feedback
 * - Long-press detection
 * - GPS location capture
 * - Toast notification on trigger
 */

import React, { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Shield, Phone, MapPin, Volume2, VolumeX } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/components/ui/toast-provider'
import { submitReport } from '@/lib/api'
import { saveOfflineReport, isOnline } from '@/lib/OfflineStorage'
import { vibrateDevice } from '@/lib/utils'
import { cn } from '@/lib/utils'

/**
 * PanicButton Component
 * 
 * The main emergency trigger for the app.
 * Designed to be large, accessible, and visually prominent.
 */
export default function PanicButton({ className, onTrigger, silentMode = false }) {
  // State
  const [isPressed, setIsPressed] = useState(false)
  const [isTriggered, setIsTriggered] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [holdProgress, setHoldProgress] = useState(0)
  
  // Refs
  const holdTimer = useRef(null)
  const progressInterval = useRef(null)
  
  // Hooks
  const { user, location } = useAuth()
  const { toast } = useToast()

  // Hold duration for trigger (in ms)
  const HOLD_DURATION = 1500

  /**
   * Handle press start
   * Starts the hold timer for safety
   */
  const handlePressStart = useCallback(() => {
    setIsPressed(true)
    setHoldProgress(0)
    
    // Vibrate on press
    if (!silentMode) {
      vibrateDevice([50])
    }

    // Start progress indicator
    const startTime = Date.now()
    progressInterval.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min((elapsed / HOLD_DURATION) * 100, 100)
      setHoldProgress(progress)
    }, 16)

    // Set timer for trigger
    holdTimer.current = setTimeout(() => {
      triggerEmergency()
    }, HOLD_DURATION)
  }, [silentMode])

  /**
   * Handle press end
   * Cancels the trigger if released early
   */
  const handlePressEnd = useCallback(() => {
    setIsPressed(false)
    setHoldProgress(0)
    
    // Clear timers
    if (holdTimer.current) {
      clearTimeout(holdTimer.current)
    }
    if (progressInterval.current) {
      clearInterval(progressInterval.current)
    }
  }, [])

  /**
   * Quick tap for instant trigger
   */
  const handleQuickTrigger = useCallback(() => {
    triggerEmergency()
  }, [])

  /**
   * Trigger emergency alert
   * Captures GPS and sends report to backend
   */
  const triggerEmergency = async () => {
    if (isTriggered || isLoading) return

    setIsTriggered(true)
    setIsLoading(true)
    setHoldProgress(0)

    // Clear any timers
    if (holdTimer.current) clearTimeout(holdTimer.current)
    if (progressInterval.current) clearInterval(progressInterval.current)

    // Haptic feedback
    if (!silentMode) {
      vibrateDevice([100, 50, 100, 50, 200])
    }

    try {
      const reportData = {
        title: 'Emergency Alert',
        description: 'Emergency triggered via panic button',
        incidentType: 'emergency',
        location: location || { lat: 40.7128, lng: -74.0060 },
        isAnonymous: true,
        triggerSource: 'app',
        timestamp: new Date().toISOString(),
      }

      // Check if online
      if (isOnline()) {
        await submitReport(reportData)
        if (!silentMode) {
          toast.success('Emergency Alert Sent!', 'Help is on the way. Stay calm and stay safe.')
        }
      } else {
        // Save offline
        await saveOfflineReport(reportData)
        if (!silentMode) {
          toast.warning('Saved Offline', 'Alert saved. Will be sent when connection is restored.')
        }
      }

      // Call custom callback if provided
      if (onTrigger) {
        onTrigger(reportData)
      }

    } catch (error) {
      console.error('Emergency trigger failed:', error)
      
      // Try to save offline as fallback
      try {
        await saveOfflineReport({
          title: 'Emergency Alert',
          description: 'Emergency triggered via panic button (API failed)',
          incidentType: 'emergency',
          location: location || { lat: 40.7128, lng: -74.0060 },
          isAnonymous: true,
          triggerSource: 'app',
        })
        toast.warning('Alert Queued', 'Connection issue. Alert saved for later sync.')
      } catch (offlineError) {
        toast.error('Alert Failed', 'Please try again or call emergency services.')
      }
    } finally {
      setIsLoading(false)
      // Reset triggered state after animation
      setTimeout(() => setIsTriggered(false), 2000)
    }
  }

  return (
    <div className={cn("relative flex flex-col items-center gap-6", className)}>
      {/* Main Panic Button */}
      <div className="relative">
        {/* Outer pulse rings */}
        <AnimatePresence>
          {!isTriggered && (
            <>
              <motion.div
                className="absolute inset-0 rounded-full bg-red-500/20"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-red-500/30"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.3, opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
              />
            </>
          )}
        </AnimatePresence>

        {/* Progress ring */}
        {isPressed && (
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 200 200"
          >
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="rgba(239, 68, 68, 0.3)"
              strokeWidth="8"
            />
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="#ef4444"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={565.48}
              strokeDashoffset={565.48 * (1 - holdProgress / 100)}
              initial={{ strokeDashoffset: 565.48 }}
            />
          </svg>
        )}

        {/* Button */}
        <motion.button
          className={cn(
            "relative w-48 h-48 rounded-full flex flex-col items-center justify-center gap-2",
            "bg-gradient-to-br from-red-500 to-red-700",
            "shadow-2xl shadow-red-500/40",
            "transition-all duration-200",
            "focus:outline-none focus:ring-4 focus:ring-red-400/50",
            isPressed && "scale-95",
            isTriggered && "from-green-500 to-green-700 shadow-green-500/40"
          )}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onMouseDown={handlePressStart}
          onMouseUp={handlePressEnd}
          onMouseLeave={handlePressEnd}
          onTouchStart={handlePressStart}
          onTouchEnd={handlePressEnd}
          disabled={isLoading}
          aria-label="Emergency panic button"
        >
          {/* Inner glow */}
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
          
          {/* Icon */}
          <motion.div
            animate={isTriggered ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            {isTriggered ? (
              <Shield className="w-16 h-16 text-white" />
            ) : (
              <AlertTriangle className="w-16 h-16 text-white" />
            )}
          </motion.div>
          
          {/* Text */}
          <span className="text-white font-bold text-xl tracking-wide">
            {isLoading ? 'SENDING...' : isTriggered ? 'SENT!' : 'SOS'}
          </span>
        </motion.button>
      </div>

      {/* Instructions */}
      <motion.p 
        className="text-sm text-muted-foreground text-center max-w-xs"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {isPressed 
          ? 'Keep holding to trigger emergency...' 
          : isTriggered 
            ? 'Emergency alert has been sent!'
            : 'Tap or hold the button to trigger emergency alert'
        }
      </motion.p>

      {/* Quick Actions */}
      <div className="flex gap-4">
        <motion.button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleQuickTrigger}
        >
          <Phone className="w-4 h-4" />
          <span className="text-sm font-medium">Quick Alert</span>
        </motion.button>

        <motion.button
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">Share Location</span>
        </motion.button>
      </div>

      {/* Location indicator */}
      {location && (
        <motion.div 
          className="flex items-center gap-2 text-xs text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <MapPin className="w-3 h-3" />
          <span>
            {location.isDefault 
              ? 'Default location (enable GPS for accuracy)'
              : `GPS: ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
            }
          </span>
        </motion.div>
      )}

      {/* Silent mode indicator */}
      {silentMode && (
        <div className="flex items-center gap-2 text-xs text-yellow-400">
          <VolumeX className="w-3 h-3" />
          <span>Silent mode active - no visual/audio feedback</span>
        </div>
      )}
    </div>
  )
}
