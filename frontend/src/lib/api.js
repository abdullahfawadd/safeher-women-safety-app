/**
 * API Service Module
 * 
 * Handles all HTTP requests to the backend server.
 * Uses Axios for HTTP requests with interceptors for auth token handling.
 */

import axios from 'axios';

// Base URL for API requests
const API_BASE_URL = '/api';

// Create Axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request interceptor
 * Automatically adds JWT token to all requests
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log API calls for developer panel
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor
 * Handles token expiration and common errors
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Optionally redirect to login
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================
// AUTHENTICATION API
// ============================================

/**
 * Login user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{token: string, user: object}>}
 */
export const login = async (email, password) => {
  const response = await api.post('/login', { email, password });
  return response.data;
};

/**
 * Register new user
 * @param {object} userData - User registration data
 * @returns {Promise<{token: string, user: object}>}
 */
export const register = async (userData) => {
  const response = await api.post('/register', userData);
  return response.data;
};

/**
 * Get current user info
 * @returns {Promise<object>} User object
 */
export const getCurrentUser = async () => {
  const response = await api.get('/me');
  return response.data;
};

// ============================================
// INCIDENT REPORTING API
// ============================================

/**
 * Submit a new incident report
 * @param {object} reportData - Incident report data
 * @returns {Promise<{success: boolean, incident: object}>}
 */
export const submitReport = async (reportData) => {
  const response = await api.post('/report', reportData);
  return response.data;
};

/**
 * Get all reports (filtered by role on backend)
 * @param {object} filters - Optional filters (status, incidentType, etc.)
 * @returns {Promise<Array>} Array of incidents
 */
export const getReports = async (filters = {}) => {
  const response = await api.get('/reports', { params: filters });
  return response.data;
};

/**
 * Get heatmap data (anonymized locations)
 * @returns {Promise<Array>} Array of heatmap points
 */
export const getHeatmapData = async () => {
  const response = await api.get('/reports/heatmap');
  return response.data;
};

/**
 * Update incident status (admin/advocate only)
 * @param {string} id - Incident ID
 * @param {string} status - New status
 * @returns {Promise<{success: boolean, incident: object}>}
 */
export const updateReportStatus = async (id, status) => {
  const response = await api.patch(`/reports/${id}/status`, { status });
  return response.data;
};

// ============================================
// SMART RING API
// ============================================

/**
 * Simulate ring trigger event
 * @param {string} triggerType - Type of trigger ('double_tap' or 'long_press')
 * @param {object} location - GPS coordinates
 * @returns {Promise<object>}
 */
export const simulateRingTrigger = async (triggerType, location) => {
  const response = await api.post('/simulateRing', { triggerType, location });
  return response.data;
};

/**
 * Get ring status
 * @returns {Promise<{connected: boolean, battery: number, lastSync: string}>}
 */
export const getRingStatus = async () => {
  const response = await api.get('/ring/status');
  return response.data;
};

/**
 * Connect or disconnect ring
 * @param {boolean} connect - Connect (true) or disconnect (false)
 * @returns {Promise<object>}
 */
export const connectRing = async (connect) => {
  const response = await api.post('/ring/connect', { connect });
  return response.data;
};

// ============================================
// DEVELOPER API
// ============================================

/**
 * Get activity logs for developer panel
 * @returns {Promise<Array>} Array of log entries
 */
export const getDeveloperLogs = async () => {
  const response = await api.get('/developer/logs');
  return response.data;
};

/**
 * Get project metadata
 * @returns {Promise<object>} Project metadata
 */
export const getProjectMetadata = async () => {
  const response = await api.get('/developer/metadata');
  return response.data;
};

/**
 * Clear developer logs
 * @returns {Promise<{success: boolean}>}
 */
export const clearLogs = async () => {
  const response = await api.post('/developer/clearLogs');
  return response.data;
};

// ============================================
// STATISTICS API
// ============================================

/**
 * Get dashboard statistics
 * @returns {Promise<object>} Statistics object
 */
export const getStats = async () => {
  const response = await api.get('/stats');
  return response.data;
};

// Export the axios instance for custom requests
export default api;
