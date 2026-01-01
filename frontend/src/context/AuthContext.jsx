/**
 * Auth Context
 * 
 * Provides authentication state and methods throughout the app.
 * Handles JWT token storage, user role management, and protected routes.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { login as apiLogin, register as apiRegister, getCurrentUser } from '../lib/api';
import { saveLog } from '../lib/OfflineStorage';

// Create auth context
const AuthContext = createContext(null);

/**
 * Auth Provider Component
 * Wraps the app and provides authentication state
 */
export function AuthProvider({ children }) {
  // User state - contains user info and role
  const [user, setUser] = useState(null);
  // Loading state for initial auth check
  const [loading, setLoading] = useState(true);
  // Error state for auth errors
  const [error, setError] = useState(null);
  // GPS coordinates
  const [location, setLocation] = useState(null);

  /**
   * Initialize auth state from localStorage
   * Runs on app mount to check for existing session
   */
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (token && savedUser) {
        try {
          // Verify token is still valid by fetching current user
          const currentUser = await getCurrentUser();
          setUser(currentUser);
        } catch (err) {
          // Token invalid or expired, clear storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  /**
   * Initialize geolocation tracking
   */
  useEffect(() => {
    if ('geolocation' in navigator) {
      // Get initial position
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toISOString(),
          });
        },
        (err) => {
          console.warn('Geolocation error:', err.message);
          // Default to NYC for prototype
          setLocation({
            lat: 40.7128,
            lng: -74.0060,
            accuracy: 0,
            timestamp: new Date().toISOString(),
            isDefault: true,
          });
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );

      // Watch position for real-time updates
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toISOString(),
          });
        },
        (err) => console.warn('Watch position error:', err.message),
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<object>} User object
   */
  const login = useCallback(async (email, password) => {
    setError(null);
    setLoading(true);

    try {
      const { token, user: userData } = await apiLogin(email, password);

      // Store token and user in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));

      setUser(userData);

      // Log the login
      await saveLog({
        type: 'auth',
        message: `User logged in: ${userData.email}`,
      });

      return userData;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Login failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Register new user
   * @param {object} userData - Registration data
   * @returns {Promise<object>} User object
   */
  const register = useCallback(async (userData) => {
    setError(null);
    setLoading(true);

    try {
      const { token, user: newUser } = await apiRegister(userData);

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(newUser));

      setUser(newUser);

      await saveLog({
        type: 'auth',
        message: `New user registered: ${newUser.email}`,
      });

      return newUser;
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Registration failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Logout user
   * Clears token and user from state and localStorage
   */
  const logout = useCallback(async () => {
    await saveLog({
      type: 'auth',
      message: `User logged out: ${user?.email}`,
    });

    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setError(null);
  }, [user]);

  /**
   * Check if user has a specific role
   * @param {...string} roles - Roles to check
   * @returns {boolean}
   */
  const hasRole = useCallback((...roles) => {
    if (!user) return false;
    return roles.includes(user.role);
  }, [user]);

  /**
   * Get current JWT token
   * @returns {string|null}
   */
  const getToken = useCallback(() => {
    return localStorage.getItem('token');
  }, []);

  /**
   * Update location manually (for testing)
   * @param {object} coords - {lat, lng}
   */
  const updateLocation = useCallback((coords) => {
    setLocation({
      ...coords,
      timestamp: new Date().toISOString(),
    });
  }, []);

  // Context value
  const value = {
    user,
    loading,
    error,
    location,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    hasRole,
    getToken,
    updateLocation,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to access auth context
 * @returns {object} Auth context value
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
