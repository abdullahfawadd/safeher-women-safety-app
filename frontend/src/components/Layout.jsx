/**
 * Layout Component
 * Role-based navigation with beautiful animations
 */

import React, { useState } from 'react'
import { Link, useNavigate, useLocation, Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Shield, Home, FileText, MapPin, LogOut, Menu, X,
  User, Bell, Code, Users, BarChart3, Settings, HelpCircle,
  Briefcase, Activity, Terminal, Bug
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const getNavItems = (role) => {
  switch (role) {
    case 'victim':
      return [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/report', label: 'New Report', icon: FileText },
        { path: '/map', label: 'Safety Map', icon: MapPin },
        { path: '/my-reports', label: 'My Reports', icon: FileText },
      ]
    case 'advocate':
      return [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/cases', label: 'Assigned Cases', icon: Briefcase },
        { path: '/map', label: 'Safety Map', icon: MapPin },
        { path: '/resources', label: 'Resources', icon: HelpCircle },
      ]
    case 'admin':
      return [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/all-reports', label: 'All Reports', icon: FileText },
        { path: '/users', label: 'Manage Users', icon: Users },
        { path: '/analytics', label: 'Analytics', icon: BarChart3 },
        { path: '/map', label: 'Safety Map', icon: MapPin },
      ]
    case 'developer':
      return [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/logs', label: 'System Logs', icon: Terminal },
        { path: '/health', label: 'System Health', icon: Activity },
        { path: '/debug', label: 'Debug Tools', icon: Bug },
      ]
    default:
      return [{ path: '/dashboard', label: 'Dashboard', icon: Home }]
  }
}

const getRoleBadge = (role) => {
  const styles = {
    admin: 'bg-red-500/20 text-red-400 border-red-500/30',
    advocate: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    developer: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    victim: 'bg-pink-500/20 text-pink-400 border-pink-500/30'
  }
  return styles[role] || styles.victim
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifications] = useState(3)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const navItems = getNavItems(user?.role)

  return (
    <div className="min-h-screen flex bg-[#0a0a0f]">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed top-0 left-0 z-50 h-full w-72 bg-[#12121a]/95 backdrop-blur-2xl border-r border-white/5",
        "transform transition-transform duration-300 lg:translate-x-0 lg:static",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-5 border-b border-white/5">
            <Link to="/dashboard" className="flex items-center gap-3">
              <motion.div 
                whileHover={{ rotate: 10, scale: 1.05 }}
                className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 via-rose-500 to-violet-600 flex items-center justify-center shadow-xl shadow-pink-500/30"
              >
                <Shield className="w-7 h-7 text-white" />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/20 to-transparent" />
              </motion.div>
              <div>
                <span className="font-bold text-2xl bg-gradient-to-r from-pink-400 via-rose-400 to-violet-400 bg-clip-text text-transparent">SafeHer</span>
                <p className="text-xs text-white/40">Protection System</p>
              </div>
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden text-white/60" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path
              return (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link to={item.path} onClick={() => setSidebarOpen(false)}>
                    <motion.div
                      whileHover={{ x: 6, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        "flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300",
                        isActive 
                          ? "bg-gradient-to-r from-pink-500/20 via-rose-500/15 to-violet-500/20 text-white border border-pink-500/30 shadow-lg shadow-pink-500/10" 
                          : "text-white/50 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                        isActive 
                          ? "bg-gradient-to-br from-pink-500 to-violet-600 shadow-lg shadow-pink-500/30" 
                          : "bg-white/5"
                      )}>
                        <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-white/60")} />
                      </div>
                      <span className="font-medium">{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeNav"
                          className="ml-auto w-2 h-2 rounded-full bg-pink-400 shadow-lg shadow-pink-400/50"
                        />
                      )}
                    </motion.div>
                  </Link>
                </motion.div>
              )
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-white/5">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/5"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center ring-2 ring-pink-500/30">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-[#12121a]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white truncate">{user?.name}</p>
                  <Badge className={cn("text-xs capitalize mt-1 border", getRoleBadge(user?.role))}>
                    {user?.role}
                  </Badge>
                </div>
              </div>
            </motion.div>
            <Button
              variant="ghost"
              className="w-full mt-3 justify-start text-white/40 hover:text-red-400 hover:bg-red-500/10 rounded-xl"
              onClick={() => { logout(); navigate('/login') }}
            >
              <LogOut className="w-4 h-4 mr-3" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen relative">
        {/* Header */}
        <header className="sticky top-0 z-30 h-20 bg-[#0a0a0f]/80 backdrop-blur-2xl border-b border-white/5 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden text-white/60" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-white">{navItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}</h1>
              <p className="text-sm text-white/40">Welcome back, {user?.name?.split(' ')[0]}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/50" />
              <span className="text-sm text-emerald-400 font-medium">Protected</span>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" className="relative text-white/60 hover:text-white">
                <Bell className="w-5 h-5" />
                {notifications > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs flex items-center justify-center font-bold shadow-lg shadow-red-500/30"
                  >
                    {notifications}
                  </motion.span>
                )}
              </Button>
            </motion.div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
