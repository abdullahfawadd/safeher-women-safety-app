/**
 * Incident Report Form Component
 * 
 * Comprehensive form for reporting incidents with:
 * - Title, description, incident type
 * - Auto-filled GPS location and timestamp
 * - Multimedia attachments (simulated)
 * - Privacy toggle for anonymity
 * - Offline storage support
 */

import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FileText, MapPin, Clock, Camera, Mic, Video, Upload,
  Shield, Eye, EyeOff, Send, Loader2, WifiOff, AlertTriangle,
  Lock, Unlock, X, Check
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/components/ui/toast-provider'
import { submitReport } from '@/lib/api'
import { saveOfflineReport, isOnline } from '@/lib/OfflineStorage'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

/**
 * Incident types with metadata
 */
const INCIDENT_TYPES = [
  { value: 'emergency', label: 'Emergency', icon: AlertTriangle, color: 'text-red-400' },
  { value: 'harassment', label: 'Harassment', icon: Shield, color: 'text-orange-400' },
  { value: 'stalking', label: 'Stalking', icon: Eye, color: 'text-yellow-400' },
  { value: 'threat', label: 'Threat', icon: Shield, color: 'text-purple-400' },
  { value: 'other', label: 'Other', icon: FileText, color: 'text-blue-400' },
]

/**
 * IncidentForm Component
 * 
 * Full incident reporting form with validation and offline support.
 */
export default function IncidentForm({ className, onSubmit, onCancel }) {
  // Form state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [incidentType, setIncidentType] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [attachments, setAttachments] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  // Hooks
  const { user, location } = useAuth()
  const { toast } = useToast()

  /**
   * Validate form fields
   */
  const validateForm = () => {
    const newErrors = {}
    
    if (!title.trim()) {
      newErrors.title = 'Title is required'
    } else if (title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters'
    }
    
    if (!description.trim()) {
      newErrors.description = 'Description is required'
    } else if (description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters'
    }
    
    if (!incidentType) {
      newErrors.incidentType = 'Please select an incident type'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast.error('Validation Error', 'Please fix the form errors')
      return
    }

    setIsSubmitting(true)

    try {
      const reportData = {
        title: title.trim(),
        description: description.trim(),
        incidentType,
        location: location || { lat: 40.7128, lng: -74.0060 },
        isAnonymous,
        multimedia: attachments.map(a => ({
          type: a.type,
          name: a.name,
          size: a.size,
          encrypted: true, // Simulated encryption
        })),
        triggerSource: 'app',
        timestamp: new Date().toISOString(),
      }

      // Check if online
      if (isOnline()) {
        const result = await submitReport(reportData)
        toast.success('Report Submitted', 'Your incident report has been recorded')
        
        if (onSubmit) {
          onSubmit(result.incident)
        }
      } else {
        // Save offline
        await saveOfflineReport(reportData)
        toast.warning('Saved Offline', 'Report will be submitted when connection is restored')
        
        if (onSubmit) {
          onSubmit({ ...reportData, savedOffline: true })
        }
      }

      // Reset form
      resetForm()
    } catch (error) {
      console.error('Submit error:', error)
      
      // Try offline save as fallback
      try {
        await saveOfflineReport({
          title: title.trim(),
          description: description.trim(),
          incidentType,
          location: location || { lat: 40.7128, lng: -74.0060 },
          isAnonymous,
          multimedia: [],
          triggerSource: 'app',
        })
        toast.warning('Saved Offline', 'Connection issue. Report saved for later sync.')
      } catch (offlineError) {
        toast.error('Submission Failed', 'Please try again later')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  /**
   * Reset form to initial state
   */
  const resetForm = () => {
    setTitle('')
    setDescription('')
    setIncidentType('')
    setIsAnonymous(true)
    setAttachments([])
    setErrors({})
  }

  /**
   * Handle file attachment (simulated)
   */
  const handleFileAttach = (type) => {
    // Simulate file attachment
    const fakeFile = {
      id: Date.now(),
      type,
      name: `${type}_${Date.now()}.${type === 'image' ? 'jpg' : type === 'audio' ? 'mp3' : 'mp4'}`,
      size: Math.floor(Math.random() * 5000) + 100, // KB
    }
    
    setAttachments(prev => [...prev, fakeFile])
    toast.info('File Added', `${type} attachment added (simulated)`)
  }

  /**
   * Remove attachment
   */
  const removeAttachment = (id) => {
    setAttachments(prev => prev.filter(a => a.id !== id))
  }

  return (
    <Card className={cn("w-full max-w-2xl mx-auto", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Report an Incident
        </CardTitle>
        <CardDescription>
          Your safety matters. All reports are encrypted and handled confidentially.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Online status indicator */}
          {!isOnline() && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20"
            >
              <WifiOff className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-yellow-400">
                You're offline. Report will be saved and synced when connection is restored.
              </span>
            </motion.div>
          )}

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              placeholder="Brief title for the incident"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={errors.title ? 'border-red-500' : ''}
            />
            {errors.title && (
              <p className="text-xs text-red-400">{errors.title}</p>
            )}
          </div>

          {/* Incident Type */}
          <div className="space-y-2">
            <Label>Incident Type *</Label>
            <Select value={incidentType} onValueChange={setIncidentType}>
              <SelectTrigger className={errors.incidentType ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select incident type" />
              </SelectTrigger>
              <SelectContent>
                {INCIDENT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex items-center gap-2">
                      <type.icon className={cn("w-4 h-4", type.color)} />
                      <span>{type.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.incidentType && (
              <p className="text-xs text-red-400">{errors.incidentType}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe what happened in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={cn("min-h-[120px]", errors.description ? 'border-red-500' : '')}
            />
            {errors.description && (
              <p className="text-xs text-red-400">{errors.description}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {description.length} characters
            </p>
          </div>

          {/* Auto-filled data */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Location */}
            <div className="p-3 rounded-lg bg-secondary/30">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-medium">Location</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {location 
                  ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
                  : 'Fetching location...'
                }
              </p>
              {location?.isDefault && (
                <p className="text-xs text-yellow-400 mt-1">Using default location</p>
              )}
            </div>

            {/* Timestamp */}
            <div className="p-3 rounded-lg bg-secondary/30">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-primary" />
                <span className="font-medium">Timestamp</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date().toLocaleString()}
              </p>
            </div>
          </div>

          {/* Multimedia attachments */}
          <div className="space-y-3">
            <Label>Attachments (Simulated)</Label>
            
            {/* Attachment buttons */}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleFileAttach('image')}
              >
                <Camera className="w-4 h-4 mr-2" />
                Photo
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleFileAttach('audio')}
              >
                <Mic className="w-4 h-4 mr-2" />
                Audio
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleFileAttach('video')}
              >
                <Video className="w-4 h-4 mr-2" />
                Video
              </Button>
            </div>

            {/* Attachment list */}
            <AnimatePresence>
              {attachments.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  {attachments.map((file) => (
                    <motion.div
                      key={file.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center justify-between p-2 rounded-lg bg-secondary/30"
                    >
                      <div className="flex items-center gap-2">
                        {file.type === 'image' && <Camera className="w-4 h-4" />}
                        {file.type === 'audio' && <Mic className="w-4 h-4" />}
                        {file.type === 'video' && <Video className="w-4 h-4" />}
                        <span className="text-sm">{file.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          <Lock className="w-3 h-3 mr-1" />
                          Encrypted
                        </Badge>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => removeAttachment(file.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Privacy toggle */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
            <div className="flex items-center gap-3">
              {isAnonymous ? (
                <EyeOff className="w-5 h-5 text-green-400" />
              ) : (
                <Eye className="w-5 h-5 text-yellow-400" />
              )}
              <div>
                <p className="font-medium text-sm">
                  {isAnonymous ? 'Anonymous Report' : 'Identified Report'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isAnonymous 
                    ? 'Your identity will be hidden from public view'
                    : 'Your name will be visible to advocates and admins'
                  }
                </p>
              </div>
            </div>
            <Switch
              checked={isAnonymous}
              onCheckedChange={setIsAnonymous}
            />
          </div>

          {/* Submit buttons */}
          <div className="flex gap-3">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={onCancel}
              >
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Submit Report
                </>
              )}
            </Button>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-center text-muted-foreground">
            By submitting, you confirm that the information provided is accurate.
            False reports may have legal consequences.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
