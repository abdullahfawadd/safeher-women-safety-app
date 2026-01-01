/**
 * Admin Dashboard
 * Dashboard for admins to manage all reports, users, and view analytics
 */

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, FileText, Shield, TrendingUp, AlertTriangle,
  CheckCircle, Clock, Eye, BarChart3, PieChart,
  ArrowUpRight, ArrowDownRight, Filter, Download,
  ChevronRight, MoreVertical, Search, RefreshCw
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const stats = [
  { label: 'Total Reports', value: '2,847', icon: FileText, color: 'from-pink-500 to-rose-500', change: '+12.5%', up: true },
  { label: 'Active Users', value: '1,234', icon: Users, color: 'from-blue-500 to-cyan-500', change: '+8.2%', up: true },
  { label: 'Resolved Cases', value: '2,156', icon: CheckCircle, color: 'from-emerald-500 to-green-500', change: '+15.3%', up: true },
  { label: 'Pending Review', value: '89', icon: Clock, color: 'from-amber-500 to-orange-500', change: '-5.1%', up: false },
]

const recentReports = [
  { id: 1, user: 'Khadija Bibi', type: 'Emergency', status: 'urgent', time: '5 min ago', location: 'Lahore' },
  { id: 2, user: 'Zainab Fatima', type: 'Harassment', status: 'in_review', time: '15 min ago', location: 'Karachi' },
  { id: 3, user: 'Rukhsana Begum', type: 'Stalking', status: 'pending', time: '1 hour ago', location: 'Islamabad' },
  { id: 4, user: 'Nasreen Akhtar', type: 'Threat', status: 'resolved', time: '2 hours ago', location: 'Lahore' },
  { id: 5, user: 'Shabana Parveen', type: 'Emergency', status: 'in_review', time: '3 hours ago', location: 'Faisalabad' },
]

const topAdvocates = [
  { id: 1, name: 'Dr. Sadia Qamar', cases: 47, rating: 4.9, avatar: '👩‍⚕️' },
  { id: 2, name: 'Bushra Ansari', cases: 42, rating: 4.8, avatar: '👩‍💼' },
  { id: 3, name: 'Tahira Parveen', cases: 38, rating: 4.9, avatar: '👩‍🏫' },
]

const incidentTypes = [
  { type: 'Emergency', count: 342, percentage: 35, color: '#ef4444' },
  { type: 'Harassment', count: 287, percentage: 29, color: '#f59e0b' },
  { type: 'Stalking', count: 198, percentage: 20, color: '#8b5cf6' },
  { type: 'Threat', count: 156, percentage: 16, color: '#ec4899' },
]

export default function AdminDashboard() {
  const { user } = useAuth()
  const [isRefreshing, setIsRefreshing] = useState(false)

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
      in_review: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
    }
    return styles[status] || styles.pending
  }

  const refresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-white/50">System overview and management</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={refresh}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"
          >
            <RefreshCw className={cn("w-4 h-4", isRefreshing && "animate-spin")} />
            Refresh
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-500 text-white shadow-lg shadow-pink-500/30"
          >
            <Download className="w-4 h-4" />
            Export Report
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.02, y: -4 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-5"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-white/40 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                <div className={cn(
                  "flex items-center gap-1 mt-2 text-sm font-medium",
                  stat.up ? 'text-emerald-400' : 'text-red-400'
                )}>
                  {stat.up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                  {stat.change}
                </div>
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
        {/* Recent Reports */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-2 rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              <FileText className="w-5 h-5 text-pink-400" />
              Recent Reports
            </h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search reports..."
                  className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-pink-500/50 w-48"
                />
              </div>
              <button className="p-2 rounded-xl bg-white/5 text-white/60 border border-white/10 hover:bg-white/10">
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-white/40 text-sm">
                  <th className="pb-4 font-medium">User</th>
                  <th className="pb-4 font-medium">Type</th>
                  <th className="pb-4 font-medium">Location</th>
                  <th className="pb-4 font-medium">Status</th>
                  <th className="pb-4 font-medium">Time</th>
                  <th className="pb-4 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((report) => (
                  <motion.tr
                    key={report.id}
                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                    className="border-t border-white/5"
                  >
                    <td className="py-4">
                      <span className="font-medium text-white">{report.user}</span>
                    </td>
                    <td className="py-4 text-white/60">{report.type}</td>
                    <td className="py-4 text-white/60">{report.location}</td>
                    <td className="py-4">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium border capitalize",
                        getStatusBadge(report.status)
                      )}>
                        {report.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-4 text-white/40 text-sm">{report.time}</td>
                    <td className="py-4">
                      <button className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex justify-center">
            <button className="text-sm text-pink-400 hover:underline flex items-center gap-1">
              View All Reports <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Incident Types Chart */}
          <motion.div 
            variants={itemVariants}
            className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
          >
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-violet-400" />
              Incident Types
            </h3>

            <div className="space-y-4">
              {incidentTypes.map((item) => (
                <div key={item.type}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-white/60">{item.type}</span>
                    <span className="text-sm text-white font-medium">{item.count}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ duration: 1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Advocates */}
          <motion.div 
            variants={itemVariants}
            className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
          >
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-400" />
              Top Advocates
            </h3>

            <div className="space-y-3">
              {topAdvocates.map((advocate, index) => (
                <motion.div
                  key={advocate.id}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-xl">
                    {advocate.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white text-sm">{advocate.name}</p>
                    <p className="text-xs text-white/40">{advocate.cases} cases resolved</p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <span className="text-sm font-medium">{advocate.rating}</span>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
