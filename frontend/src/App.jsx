/**
 * Main App Component
 * 
 * Sets up routing with role-specific dashboards and protected routes.
 */

import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Pages - Role-specific dashboards
import LoginPage from './pages/LoginPage'
import VictimDashboard from './pages/VictimDashboard'
import AdvocateDashboard from './pages/AdvocateDashboard'
import AdminDashboard from './pages/AdminDashboard'
import DeveloperDashboard from './pages/DeveloperDashboard'
import ReportPage from './pages/ReportPage'
import MyReportsPage from './pages/MyReportsPage'
import SafetyMapPage from './pages/SafetyMapPage'

// Components
import Layout from './components/Layout'

/**
 * Role-based Dashboard Router
 */
function DashboardRouter() {
  const { user } = useAuth()
  
  switch (user?.role) {
    case 'admin':
      return <AdminDashboard />
    case 'advocate':
      return <AdvocateDashboard />
    case 'developer':
      return <DeveloperDashboard />
    case 'victim':
    default:
      return <VictimDashboard />
  }
}

/**
 * Protected Route Component
 * 
 * Wraps routes that require authentication.
 * Optionally checks for specific roles.
 */
function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user, loading } = useAuth()
  const location = useLocation()

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 rounded-full border-primary border-t-transparent animate-spin" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check role if roles are specified
  if (roles && !roles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

/**
 * Public Route Component
 * 
 * Redirects authenticated users away from public pages like login.
 */
function PublicRoute({ children }) {
  const { isAuthenticated, user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-12 h-12 border-4 rounded-full border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  // Redirect authenticated users to dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

/**
 * App Component
 */
function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } 
      />

      {/* Protected routes with layout */}
      <Route 
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard - Routes based on user role */}
        <Route path="/dashboard" element={<DashboardRouter />} />
        
        {/* Victim routes */}
        <Route path="/report" element={<ReportPage />} />
        <Route path="/my-reports" element={<MyReportsPage />} />
        <Route path="/map" element={<SafetyMapPage />} />
        
        {/* Advocate routes */}
        <Route path="/cases" element={<AdvocateDashboard />} />
        <Route path="/resources" element={<AdvocateDashboard />} />
        
        {/* Admin routes */}
        <Route path="/all-reports" element={<AdminDashboard />} />
        <Route path="/users" element={<AdminDashboard />} />
        <Route path="/analytics" element={<AdminDashboard />} />
        
        {/* Developer routes */}
        <Route path="/logs" element={<DeveloperDashboard />} />
        <Route path="/health" element={<DeveloperDashboard />} />
        <Route path="/debug" element={<DeveloperDashboard />} />
      </Route>

      {/* Redirect root to dashboard or login */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* 404 - Redirect to dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
