/**
 * Advocate Dashboard
 * Dashboard for advocates to manage assigned cases and help victims
 */

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Briefcase, Users, Clock, CheckCircle, AlertTriangle, 
  MessageSquare, Phone, Video, ChevronRight, Filter,
  TrendingUp, Calendar, Star, Heart, Shield
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const assignedCases = [
  { 
    id: 1, 
    victim: 'Fatima Noor', 
    type: 'Harassment', 
    status: 'urgent',
    priority: 'high',
    date: '2 hours ago',
    location: 'Lahore, Gulberg',
    avatar: '👩'
  },
  { 
    id: 2, 
    victim: 'Amina Bibi', 
    type: 'Stalking', 
    status: 'in_progress',
    priority: 'medium',
    date: '1 day ago',
    location: 'Lahore, DHA',
    avatar: '👩‍🦱'
  },
  { 
    id: 3, 
    victim: 'Rabia Khatoon', 
    type: 'Threat', 
    status: 'pending',
    priority: 'low',
    date: '3 days ago',
    location: 'Lahore, Model Town',
    avatar: '👩‍💼'
  },
]

const stats = [
  { label: 'Active Cases', value: 12, icon: Briefcase, color: 'from-pink-500 to-rose-500', change: '+3' },
  { label: 'Resolved Today', value: 5, icon: CheckCircle, color: 'from-emerald-500 to-green-500', change: '+2' },
  { label: 'Pending Review', value: 8, icon: Clock, color: 'from-amber-500 to-orange-500', change: '-1' },
  { label: 'Urgent Cases', value: 3, icon: AlertTriangle, color: 'from-red-500 to-rose-600', change: '+1' },
]

const upcomingSchedule = [
  { id: 1, title: 'Counseling Session', victim: 'Fatima Noor', time: '10:00 AM', type: 'video' },
  { id: 2, title: 'Follow-up Call', victim: 'Amina Bibi', time: '2:00 PM', type: 'phone' },
  { id: 3, title: 'Case Review', victim: 'Rabia Khatoon', time: '4:30 PM', type: 'meeting' },
]

export default function AdvocateDashboard() {
  const { user } = useAuth()
  const [filter, setFilter] = useState('all')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  const getStatusBadge = (status) => {
    const styles = {
      urgent: 'bg-red-500/20 text-red-400 border-red-500/30',
      in_progress: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
    }
    return styles[status] || styles.pending
  }

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-red-500',
      medium: 'bg-yellow-500',
      low: 'bg-green-500',
    }
    return colors[priority] || colors.medium
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-violet-500/20 border border-white/10 p-6">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-xl shadow-blue-500/30">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-white/60 text-sm">Welcome back, Advocate</p>
              <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
              <p className="text-white/50 text-sm mt-1">You're making a difference today</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all"
            >
              <Video className="w-4 h-4" />
              Start Session
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.02, y: -4 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/40 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                <span className={cn(
                  "text-xs font-medium",
                  stat.change.startsWith('+') ? 'text-emerald-400' : 'text-red-400'
                )}>
                  {stat.change} today
                </span>
              </div>
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center",
                `bg-gradient-to-br ${stat.color}`
              )}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Assigned Cases */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-2 rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-400" />
              Assigned Cases
            </h3>
            <div className="flex items-center gap-2">
              {['all', 'urgent', 'in_progress', 'pending'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize",
                    filter === f 
                      ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" 
                      : "text-white/40 hover:text-white"
                  )}
                >
                  {f.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {assignedCases
              .filter(c => filter === 'all' || c.status === filter)
              .map((caseItem) => (
              <motion.div
                key={caseItem.id}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer border border-white/5"
              >
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500/20 to-violet-500/20 flex items-center justify-center text-2xl">
                    {caseItem.avatar}
                  </div>
                  <span className={cn(
                    "absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-[#1a1a2e]",
                    getPriorityColor(caseItem.priority)
                  )} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-white">{caseItem.victim}</h4>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium border",
                      getStatusBadge(caseItem.status)
                    )}>
                      {caseItem.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-white/50">{caseItem.type} • {caseItem.location}</p>
                  <p className="text-xs text-white/30 mt-1">{caseItem.date}</p>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center hover:bg-emerald-500/30"
                  >
                    <Phone className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center hover:bg-blue-500/30"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </motion.button>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Today's Schedule */}
          <motion.div 
            variants={itemVariants}
            className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
          >
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-violet-400" />
              Today's Schedule
            </h3>

            <div className="space-y-3">
              {upcomingSchedule.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                >
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    item.type === 'video' && "bg-blue-500/20 text-blue-400",
                    item.type === 'phone' && "bg-emerald-500/20 text-emerald-400",
                    item.type === 'meeting' && "bg-violet-500/20 text-violet-400"
                  )}>
                    {item.type === 'video' && <Video className="w-5 h-5" />}
                    {item.type === 'phone' && <Phone className="w-5 h-5" />}
                    {item.type === 'meeting' && <Users className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="text-xs text-white/40">{item.victim}</p>
                  </div>
                  <span className="text-xs text-white/50">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            variants={itemVariants}
            className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
          >
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Your Impact
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-white/60">Cases Resolved</span>
                <span className="text-white font-bold">127</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '85%' }}
                  transition={{ duration: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-500"
                />
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <span className="text-white/60">Satisfaction Rate</span>
                <span className="text-white font-bold flex items-center gap-1">
                  4.9 <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '98%' }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-amber-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
