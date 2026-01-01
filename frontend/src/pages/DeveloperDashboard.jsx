/**
 * Developer Dashboard
 * Dashboard for developers with system health, logs, and debug tools
 * Team: M Abdullah Fawad (232052), M Ehtisham Amjad (231996), Hamdan Ali
 */

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Terminal, Activity, Bug, Server, Database, Cpu, 
  HardDrive, Wifi, Clock, Code, GitBranch, Users,
  RefreshCw, Download, AlertTriangle, CheckCircle,
  XCircle, Info, ChevronRight, Copy, ExternalLink,
  Github, Linkedin, Mail, Heart, Zap, Shield
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

// Team Members
const teamMembers = [
  { 
    name: 'M Abdullah Fawad', 
    rollNo: '232052', 
    role: 'Lead Developer',
    avatar: '👨‍💻',
    contribution: 'Frontend Architecture & UI/UX'
  },
  { 
    name: 'M Ehtisham Amjad', 
    rollNo: '231996', 
    role: 'Backend Developer',
    avatar: '👨‍🔧',
    contribution: 'API & Database Design'
  },
  { 
    name: 'Hamdan Ali', 
    rollNo: '-', 
    role: 'Full Stack Developer',
    avatar: '👨‍🎓',
    contribution: 'Integration & Testing'
  },
]

// System metrics
const systemMetrics = [
  { label: 'CPU Usage', value: 45, max: 100, unit: '%', icon: Cpu, color: 'from-blue-500 to-cyan-500' },
  { label: 'Memory', value: 62, max: 100, unit: '%', icon: HardDrive, color: 'from-violet-500 to-purple-500' },
  { label: 'API Latency', value: 45, max: 200, unit: 'ms', icon: Wifi, color: 'from-emerald-500 to-green-500' },
  { label: 'DB Queries/s', value: 127, max: 500, unit: '', icon: Database, color: 'from-pink-500 to-rose-500' },
]

// API Endpoints status
const apiEndpoints = [
  { endpoint: '/api/login', status: 'operational', latency: '23ms', method: 'POST' },
  { endpoint: '/api/reports', status: 'operational', latency: '45ms', method: 'GET' },
  { endpoint: '/api/report', status: 'operational', latency: '89ms', method: 'POST' },
  { endpoint: '/api/ring/status', status: 'operational', latency: '12ms', method: 'GET' },
  { endpoint: '/api/simulateRing', status: 'degraded', latency: '156ms', method: 'POST' },
]

// Recent logs
const initialLogs = [
  { id: 1, level: 'info', message: 'Server started on port 3001', timestamp: '10:45:23' },
  { id: 2, level: 'info', message: 'Database connection established', timestamp: '10:45:24' },
  { id: 3, level: 'success', message: 'User authentication successful', timestamp: '10:46:12' },
  { id: 4, level: 'warning', message: 'High memory usage detected', timestamp: '10:47:33' },
  { id: 5, level: 'info', message: 'Report submitted successfully', timestamp: '10:48:01' },
  { id: 6, level: 'error', message: 'Failed to send notification', timestamp: '10:48:45' },
  { id: 7, level: 'success', message: 'Ring trigger processed', timestamp: '10:49:22' },
]

export default function DeveloperDashboard() {
  const { user } = useAuth()
  const [logs, setLogs] = useState(initialLogs)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [metrics, setMetrics] = useState(systemMetrics)

  // Simulate live metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(m => ({
        ...m,
        value: Math.max(10, Math.min(m.max - 10, m.value + (Math.random() - 0.5) * 10))
      })))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Simulate new logs
  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        level: ['info', 'success', 'warning'][Math.floor(Math.random() * 3)],
        message: [
          'API request processed',
          'Cache refreshed',
          'User session validated',
          'WebSocket connection established',
          'Background job completed',
        ][Math.floor(Math.random() * 5)],
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false })
      }
      setLogs(prev => [newLog, ...prev.slice(0, 19)])
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  const getLogIcon = (level) => {
    switch (level) {
      case 'error': return <XCircle className="w-4 h-4 text-red-400" />
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />
      case 'success': return <CheckCircle className="w-4 h-4 text-emerald-400" />
      default: return <Info className="w-4 h-4 text-blue-400" />
    }
  }

  const getLogColor = (level) => {
    switch (level) {
      case 'error': return 'text-red-400'
      case 'warning': return 'text-yellow-400'
      case 'success': return 'text-emerald-400'
      default: return 'text-blue-400'
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500/20 via-green-500/10 to-cyan-500/20 border border-white/10 p-6">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-xl shadow-emerald-500/30">
              <Code className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-white/60 text-sm">Developer Console</p>
              <h1 className="text-2xl font-bold text-white">System Overview</h1>
              <p className="text-white/50 text-sm mt-1">SafeHer v1.0.0 • Build #2026.01.02</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-sm text-emerald-400 font-medium">All Systems Operational</span>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* System Metrics */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <motion.div
            key={metric.label}
            whileHover={{ scale: 1.02, y: -4 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                `bg-gradient-to-br ${metric.color}`
              )}>
                <metric.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                {Math.round(metric.value)}{metric.unit}
              </span>
            </div>
            <p className="text-white/40 text-sm">{metric.label}</p>
            <div className="mt-2 w-full h-1.5 rounded-full bg-white/10">
              <motion.div
                className={cn("h-full rounded-full bg-gradient-to-r", metric.color)}
                animate={{ width: `${(metric.value / metric.max) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Logs */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-2 rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-400" />
              System Logs
            </h3>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 text-sm hover:bg-white/10">
                Clear
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 text-sm hover:bg-white/10">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="h-80 overflow-y-auto p-4 font-mono text-sm bg-[#0a0a0f]">
            <AnimatePresence>
              {logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3 py-2 border-b border-white/5"
                >
                  {getLogIcon(log.level)}
                  <span className="text-white/30">[{log.timestamp}]</span>
                  <span className={getLogColor(log.level)}>{log.message}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* API Status */}
        <motion.div 
          variants={itemVariants}
          className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] border border-white/10 p-6"
        >
          <h3 className="font-bold text-white mb-4 flex items-center gap-2">
            <Server className="w-5 h-5 text-violet-400" />
            API Endpoints
          </h3>

          <div className="space-y-3">
            {apiEndpoints.map((api, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 4 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
              >
                <span className={cn(
                  "w-2 h-2 rounded-full",
                  api.status === 'operational' ? 'bg-emerald-400' : 'bg-yellow-400'
                )} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-mono text-white truncate">{api.endpoint}</p>
                  <p className="text-xs text-white/40">{api.method} • {api.latency}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Team Section */}
      <motion.div 
        variants={itemVariants}
        className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] via-[#16162a] to-[#0f0f1a] border border-white/10 p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-white text-xl flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-400" />
              Development Team
            </h3>
            <p className="text-white/40 text-sm mt-1">SQE Project - Woman Safety App</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-400 text-xs font-medium border border-pink-500/30">
              FAST NUCES
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              whileHover={{ scale: 1.02, y: -4 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-6"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/10 to-violet-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-pink-500/20 to-violet-500/20 flex items-center justify-center text-4xl mb-4 border border-white/10">
                  {member.avatar}
                </div>
                
                <div className="text-center">
                  <h4 className="font-bold text-white text-lg">{member.name}</h4>
                  {member.rollNo !== '-' && (
                    <p className="text-pink-400 text-sm font-medium">{member.rollNo}</p>
                  )}
                  <p className="text-white/50 text-sm mt-1">{member.role}</p>
                  <p className="text-white/30 text-xs mt-2">{member.contribution}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Info */}
        <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/40">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-pink-400" />
              SafeHer - Woman Safety App
            </span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-emerald-400" />
              React + Express + Tailwind
            </span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              SQE Course Project 2026
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
