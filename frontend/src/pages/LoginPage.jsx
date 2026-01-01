/**
 * Login Page Component
 * 
 * Secure authentication page with:
 * - Email/password login
 * - Role-based access
 * - Form validation
 * - Animated UI
 */

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Shield, Mail, Lock, Eye, EyeOff, LogIn, User, 
  AlertCircle, Loader2, Sparkles
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/components/ui/toast-provider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { cn } from '@/lib/utils'

/**
 * LoginPage Component
 * 
 * Beautiful, animated login page with form validation.
 */
export default function LoginPage() {
  // State
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})

  // Hooks
  const { login } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  /**
   * Validate form
   */
  const validateForm = () => {
    const newErrors = {}
    
    if (!email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /**
   * Handle login submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)
    setErrors({})

    try {
      const user = await login(email, password)
      toast.success('Welcome Back!', `Logged in as ${user.name}`)
      
      // Redirect based on role
      if (user.role === 'admin' || user.role === 'advocate') {
        navigate('/admin')
      } else if (user.role === 'developer') {
        navigate('/developer')
      } else {
        navigate('/dashboard')
      }
    } catch (error) {
      setErrors({ form: error.message || 'Login failed' })
      toast.error('Login Failed', error.message || 'Please check your credentials')
    } finally {
      setIsLoading(false)
    }
  }

  /**
   * Quick login for demo accounts
   */
  const quickLogin = async (testEmail) => {
    setEmail(testEmail)
    setPassword('password123')
    
    setIsLoading(true)
    try {
      const user = await login(testEmail, 'password123')
      toast.success('Welcome!', `Logged in as ${user.name}`)
      
      if (user.role === 'admin' || user.role === 'advocate') {
        navigate('/admin')
      } else if (user.role === 'developer') {
        navigate('/developer')
      } else {
        navigate('/dashboard')
      }
    } catch (error) {
      toast.error('Login Failed', error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="backdrop-blur-lg bg-card/80 border-white/10">
          <CardHeader className="text-center">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center mb-4 shadow-lg shadow-primary/30"
            >
              <Shield className="w-10 h-10 text-white" />
            </motion.div>
            
            <CardTitle className="text-2xl font-bold gradient-text">
              SafeHer
            </CardTitle>
            <CardDescription>
              Woman Safety App - Your Protection, Our Priority
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form error */}
              {errors.form && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm"
                >
                  <AlertCircle className="w-4 h-4" />
                  {errors.form}
                </motion.div>
              )}

              {/* Email field */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={cn("pl-10", errors.email && "border-destructive")}
                    disabled={isLoading}
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email}</p>
                )}
              </div>

              {/* Password field */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={cn("pl-10 pr-10", errors.password && "border-destructive")}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password}</p>
                )}
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4 mr-2" />
                    Sign In
                  </>
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-4">
            {/* Demo accounts */}
            <div className="w-full">
              <div className="relative flex items-center justify-center py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <span className="relative bg-card px-2 text-xs text-muted-foreground flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Demo Accounts
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('victim@test.com')}
                  disabled={isLoading}
                >
                  <User className="w-3 h-3 mr-1" />
                  Victim
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('advocate@test.com')}
                  disabled={isLoading}
                >
                  <Shield className="w-3 h-3 mr-1" />
                  Advocate
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('admin@test.com')}
                  disabled={isLoading}
                >
                  <Shield className="w-3 h-3 mr-1" />
                  Admin
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => quickLogin('developer@test.com')}
                  disabled={isLoading}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Developer
                </Button>
              </div>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              This is a prototype. All demo accounts use password: <code className="bg-secondary px-1 rounded">password123</code>
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}
