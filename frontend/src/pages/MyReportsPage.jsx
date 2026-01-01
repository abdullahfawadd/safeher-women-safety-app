/**
 * My Reports Page - For victims to view their submitted reports
 */

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FileText, Clock, CheckCircle, AlertTriangle, Eye,
  Filter, Search, ChevronRight, Calendar, MapPin
} from 'lucide-react'
import { cn } from '@/lib/utils'

const myReports = [
  { 
    id: 1, 
    title: 'Emergency Alert', 
    type: 'emergency', 
    status: 'resolved',
    date: 'Jan 1, 2026',
    location: 'Lahore, Johar Town',
    description: 'Emergency triggered via panic button'
  },
  { 
    id: 2, 
    title: 'Harassment Incident', 
    type: 'harassment', 
    status: 'in_review',
    date: 'Dec 28, 2025',
    location: 'Lahore, Iqbal Town',
    description: 'Street harassment reported with details'
  },
  { 
    id: 3, 
    title: 'Suspicious Activity', 
    type: 'stalking', 
    status: 'pending',
    date: 'Dec 25, 2025',
    location: 'Lahore, Township',
    description: 'Someone following repeatedly'
  },
]

export default function MyReportsPage() {
  const [filter, setFilter] = useState('all')

  const getStatusBadge = (status) => {
    const styles = {
      resolved: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      in_review: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    }
    return styles[status] || styles.pending
  }

  const getTypeColor = (type) => {
    const colors = {
      emergency: 'from-red-500 to-rose-500',
      harassment: 'from-amber-500 to-orange-500',
      stalking: 'from-violet-500 to-purple-500',
      threat: 'from-pink-500 to-rose-500',
    }
    return colors[type] || 'from-gray-500 to-gray-600'
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">My Reports</h1>
          <p className="text-white/50">View and track your submitted reports</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search reports..."
              className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-pink-500/50"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['all', 'pending', 'in_review', 'resolved'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize whitespace-nowrap",
              filter === f 
                ? "bg-pink-500/20 text-pink-400 border border-pink-500/30" 
                : "bg-white/5 text-white/40 border border-white/10 hover:text-white"
            )}
          >
            {f.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Reports List */}
      <div className="space-y-4">
        {myReports
          .filter(r => filter === 'all' || r.status === filter)
          .map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ x: 4 }}
            className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-5 cursor-pointer hover:border-white/20 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br",
                getTypeColor(report.type)
              )}>
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-white">{report.title}</h3>
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-xs font-medium border capitalize",
                    getStatusBadge(report.status)
                  )}>
                    {report.status.replace('_', ' ')}
                  </span>
                </div>
                
                <p className="text-white/50 text-sm mb-3">{report.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-white/40">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {report.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {report.location}
                  </span>
                </div>
              </div>

              <button className="p-2 rounded-xl bg-white/5 text-white/40 hover:text-white hover:bg-white/10">
                <Eye className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {myReports.filter(r => filter === 'all' || r.status === filter).length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40">No reports found</p>
        </div>
      )}
    </motion.div>
  )
}
