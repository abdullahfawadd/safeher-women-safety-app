/**
 * Victim Dashboard
 * Main dashboard for victims/users with panic button, ring, and quick actions
 */

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Shield, MapPin, FileText, Phone, Share2, Clock, 
  AlertTriangle, ChevronRight, Heart, Users, Zap,
  Navigation, Bell, Star
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import PanicButton from '@/components/PanicButton'
import SmartRing3D from '@/components/SmartRing3D'
import SafetyMap from '@/components/SafetyMap'
import { cn } from '@/lib/utils'

const quickActions = [
  { icon: Phone, label: 'Quick Call', color: 'from-emerald-500 to-green-500', description: 'Emergency contacts' },
  { icon: Share2, label: 'Share Location', color: 'from-blue-500 to-cyan-500', description: 'Send to trusted' },
  { icon: FileText, label: 'New Report', color: 'from-violet-500 to-purple-500', description: 'File incident', to: '/report' },
  { icon: MapPin, label: 'Safe Zones', color: 'from-pink-500 to-rose-500', description: 'Nearby places', to: '/map' },
]

const recentActivity = [
  { id: 1, type: 'alert', message: 'Emergency alert sent successfully', time: '2 hours ago', icon: AlertTriangle, color: 'text-red-400' },
  { id: 2, type: 'report', message: 'Incident report submitted', time: '1 day ago', icon: FileText, color: 'text-blue-400' },
  { id: 3, type: 'location', message: 'Location shared with contacts', time: '2 days ago', icon: Share2, color: 'text-emerald-400' },
]

const trustedContacts = [
  { id: 1, name: 'Ayesha Bibi', relation: 'Sister', avatar: '👩', status: 'online' },
  { id: 2, name: 'Muhammad Tariq', relation: 'Father', avatar: '👨', status: 'online' },
  { id: 3, name: 'Sana Javed', relation: 'Friend', avatar: '👩‍🦱', status: 'offline' },
]

export default function VictimDashboard() {
  const { user } = useAuth()
  const [safetyScore] = useState(92)
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Good Morning')
    else if (hour < 17) setGreeting('Good Afternoon')
    else setGreeting('Good Evening')
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-500/20 via-rose-500/10 to-violet-500/20 border border-white/10 p-6">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-white/60 text-sm">{greeting}</p>
            <h1 className="text-3xl font-bold text-white mt-1">
              Welcome back, <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">{user?.name?.split(' ')[0]}</span>
            </h1>
            <p className="text-white/50 mt-2">Your safety is our priority. Stay protected.</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Safety Score */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative w-24 h-24"
            >
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="48" cy="48" r="40"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="48" cy="48" r="40"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 251" }}
                  animate={{ strokeDasharray: `${safetyScore * 2.51} 251` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">{safetyScore}</span>
                <span className="text-xs text-white/40">Score</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Panic Button */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <PanicButton />
        </motion.div>

        {/* Right Column - Smart Ring */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <SmartRing3D />
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.label}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              {action.to ? (
                <Link to={action.to} className="block">
                  <ActionCard action={action} />
                </Link>
              ) : (
                <ActionCard action={action} />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Trusted Contacts */}
        <motion.div 
          variants={itemVariants}
          className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-pink-400" />
              Trusted Contacts
            </h3>
            <button className="text-xs text-pink-400 hover:underline">Manage</button>
          </div>
          
          <div className="space-y-3">
            {trustedContacts.map((contact) => (
              <motion.div
                key={contact.id}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500/20 to-violet-500/20 flex items-center justify-center text-2xl">
                  {contact.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white">{contact.name}</p>
                  <p className="text-xs text-white/40">{contact.relation}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "w-2 h-2 rounded-full",
                    contact.status === 'online' ? "bg-emerald-400" : "bg-gray-500"
                  )} />
                  <Phone className="w-4 h-4 text-white/40" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div 
          variants={itemVariants}
          className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-violet-400" />
              Recent Activity
            </h3>
            <Link to="/my-reports" className="text-xs text-violet-400 hover:underline">View All</Link>
          </div>
          
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <motion.div
                key={activity.id}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/5"
              >
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-white/5", activity.color)}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">{activity.message}</p>
                  <p className="text-xs text-white/40">{activity.time}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-white/20" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Safety Map Preview */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Navigation className="w-5 h-5 text-cyan-400" />
            Safety Map
          </h2>
          <Link to="/map" className="text-sm text-cyan-400 hover:underline flex items-center gap-1">
            View Full Map <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <SafetyMap compact />
      </motion.div>
    </motion.div>
  )
}

function ActionCard({ action }) {
  return (
    <div className={cn(
      "p-4 rounded-2xl border border-white/10 cursor-pointer transition-all",
      "bg-gradient-to-br from-white/5 to-white/[0.02]",
      "hover:shadow-lg hover:border-white/20"
    )}>
      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center mb-3",
        `bg-gradient-to-br ${action.color} shadow-lg`
      )}>
        <action.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="font-semibold text-white">{action.label}</h3>
      <p className="text-xs text-white/40 mt-1">{action.description}</p>
    </div>
  )
}
