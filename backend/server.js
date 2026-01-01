/**
 * Woman Safety App - Mock Express Backend Server
 * 
 * This server provides mock API endpoints for:
 * - JWT Authentication with role-based access
 * - Emergency report submission and retrieval
 * - Smart ring simulation
 * - Real-time updates simulation
 * 
 * NOTE: This is a PROTOTYPE backend - not production ready
 */

import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = 3001;
const JWT_SECRET = 'woman-safety-prototype-secret-key-2024';

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// MOCK DATABASE (In-memory storage)
// ============================================

/**
 * Mock users database with different roles
 * Roles: victim, advocate, admin, developer
 */
const users = [
  {
    id: '1',
    email: 'victim@test.com',
    password: 'password123',
    name: 'Sarah Johnson',
    role: 'victim',
    phone: '+1234567890',
    emergencyContacts: [
      { name: 'Mom', phone: '+1987654321' },
      { name: 'Sister', phone: '+1456789012' }
    ]
  },
  {
    id: '2',
    email: 'advocate@test.com',
    password: 'password123',
    name: 'Dr. Sadia Qamar',
    role: 'advocate',
    organization: 'Aurat Foundation'
  },
  {
    id: '3',
    email: 'admin@test.com',
    password: 'password123',
    name: 'Admin User',
    role: 'admin'
  },
  {
    id: '4',
    email: 'developer@test.com',
    password: 'password123',
    name: 'Dev Team',
    role: 'developer'
  }
];

/**
 * Mock incidents database
 * Stores all reported incidents with metadata
 */
let incidents = [
  {
    id: uuidv4(),
    userId: '1',
    userName: 'Anonymous',
    title: 'Street Harassment',
    description: 'Verbal harassment near Central Park',
    incidentType: 'harassment',
    location: { lat: 40.7829, lng: -73.9654 },
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: 'reported',
    isAnonymous: true,
    multimedia: [],
    triggerSource: 'app'
  },
  {
    id: uuidv4(),
    userId: '1',
    userName: 'Anonymous',
    title: 'Suspicious Following',
    description: 'Someone followed me for several blocks',
    incidentType: 'stalking',
    location: { lat: 40.7589, lng: -73.9851 },
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    status: 'in_review',
    isAnonymous: true,
    multimedia: [],
    triggerSource: 'ring'
  },
  {
    id: uuidv4(),
    userId: '1',
    userName: 'Sarah J.',
    title: 'Workplace Incident',
    description: 'Inappropriate behavior at workplace',
    incidentType: 'harassment',
    location: { lat: 40.7484, lng: -73.9857 },
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    status: 'resolved',
    isAnonymous: false,
    multimedia: [],
    triggerSource: 'app'
  },
  {
    id: uuidv4(),
    userId: '1',
    userName: 'Anonymous',
    title: 'Emergency - Unsafe Area',
    description: 'Felt unsafe in parking garage',
    incidentType: 'emergency',
    location: { lat: 40.7614, lng: -73.9776 },
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    status: 'reported',
    isAnonymous: true,
    multimedia: [],
    triggerSource: 'ring'
  },
  {
    id: uuidv4(),
    userId: '1',
    userName: 'Anonymous',
    title: 'Verbal Threat',
    description: 'Received threatening comments',
    incidentType: 'threat',
    location: { lat: 40.7549, lng: -73.9840 },
    timestamp: new Date(Date.now() - 172800000).toISOString(),
    status: 'in_review',
    isAnonymous: true,
    multimedia: [],
    triggerSource: 'app'
  }
];

/**
 * Activity logs for developer panel
 */
let activityLogs = [
  { id: uuidv4(), type: 'system', message: 'Server started', timestamp: new Date().toISOString() },
  { id: uuidv4(), type: 'api', message: 'GET /reports called', timestamp: new Date().toISOString() }
];

/**
 * Ring simulation state
 */
let ringState = {
  connected: true,
  battery: 85,
  lastSync: new Date().toISOString()
};

// ============================================
// AUTHENTICATION MIDDLEWARE
// ============================================

/**
 * Middleware to verify JWT token
 * Extracts user info and attaches to request
 */
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

/**
 * Middleware to check for specific roles
 */
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
};

// ============================================
// API ENDPOINTS
// ============================================

/**
 * POST /api/login
 * Authenticates user and returns JWT token
 * 
 * Body: { email, password }
 * Returns: { token, user }
 */
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // Find user in mock database
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    // Log failed attempt
    activityLogs.push({
      id: uuidv4(),
      type: 'auth',
      message: `Failed login attempt for ${email}`,
      timestamp: new Date().toISOString()
    });
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  // Generate JWT token (expires in 24 hours)
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  // Log successful login
  activityLogs.push({
    id: uuidv4(),
    type: 'auth',
    message: `User ${user.email} logged in successfully`,
    timestamp: new Date().toISOString()
  });

  // Return token and user info (excluding password)
  const { password: _, ...userWithoutPassword } = user;
  res.json({ token, user: userWithoutPassword });
});

/**
 * POST /api/register
 * Registers a new user (prototype - no validation)
 */
app.post('/api/register', (req, res) => {
  const { email, password, name, phone } = req.body;

  // Check if user exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  const newUser = {
    id: uuidv4(),
    email,
    password,
    name,
    phone,
    role: 'victim',
    emergencyContacts: []
  };

  users.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const { password: _, ...userWithoutPassword } = newUser;
  res.json({ token, user: userWithoutPassword });
});

/**
 * GET /api/me
 * Returns current user info based on JWT
 */
app.get('/api/me', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  const { password: _, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

/**
 * POST /api/report
 * Submits a new incident report
 * 
 * Body: { title, description, incidentType, location, isAnonymous, multimedia, triggerSource }
 * Returns: { success, incident }
 */
app.post('/api/report', authenticateToken, (req, res) => {
  const { title, description, incidentType, location, isAnonymous, multimedia, triggerSource } = req.body;

  const user = users.find(u => u.id === req.user.id);
  
  const newIncident = {
    id: uuidv4(),
    userId: req.user.id,
    userName: isAnonymous ? 'Anonymous' : (user?.name?.split(' ')[0] + ' ' + (user?.name?.split(' ')[1]?.[0] || '') + '.'),
    title: title || 'Emergency Alert',
    description: description || 'Emergency triggered',
    incidentType: incidentType || 'emergency',
    location: location || { lat: 40.7128, lng: -74.0060 },
    timestamp: new Date().toISOString(),
    status: 'reported',
    isAnonymous: isAnonymous !== false,
    multimedia: multimedia || [],
    triggerSource: triggerSource || 'app'
  };

  incidents.unshift(newIncident);

  // Log the incident
  activityLogs.push({
    id: uuidv4(),
    type: 'emergency',
    message: `New ${incidentType || 'emergency'} report from ${isAnonymous ? 'anonymous user' : user?.name}`,
    timestamp: new Date().toISOString()
  });

  console.log(`🚨 NEW INCIDENT REPORTED: ${newIncident.title} at ${newIncident.timestamp}`);

  res.json({ success: true, incident: newIncident });
});

/**
 * GET /api/reports
 * Fetches all incident reports (filtered by role)
 * 
 * Query params: status, incidentType, startDate, endDate
 */
app.get('/api/reports', authenticateToken, (req, res) => {
  const { status, incidentType, startDate, endDate } = req.query;
  
  let filteredIncidents = [...incidents];

  // Filter by user if victim role
  if (req.user.role === 'victim') {
    filteredIncidents = filteredIncidents.filter(i => i.userId === req.user.id);
  }

  // Apply filters
  if (status) {
    filteredIncidents = filteredIncidents.filter(i => i.status === status);
  }
  if (incidentType) {
    filteredIncidents = filteredIncidents.filter(i => i.incidentType === incidentType);
  }
  if (startDate) {
    filteredIncidents = filteredIncidents.filter(i => new Date(i.timestamp) >= new Date(startDate));
  }
  if (endDate) {
    filteredIncidents = filteredIncidents.filter(i => new Date(i.timestamp) <= new Date(endDate));
  }

  // Log API call
  activityLogs.push({
    id: uuidv4(),
    type: 'api',
    message: `GET /reports - ${filteredIncidents.length} results`,
    timestamp: new Date().toISOString()
  });

  res.json(filteredIncidents);
});

/**
 * GET /api/reports/heatmap
 * Returns anonymized location data for heatmap visualization
 */
app.get('/api/reports/heatmap', (req, res) => {
  // Return only location data (anonymized)
  const heatmapData = incidents.map(i => ({
    lat: i.location.lat + (Math.random() - 0.5) * 0.01, // Slight randomization for privacy
    lng: i.location.lng + (Math.random() - 0.5) * 0.01,
    intensity: i.incidentType === 'emergency' ? 1 : 0.6
  }));

  res.json(heatmapData);
});

/**
 * PATCH /api/reports/:id/status
 * Updates incident status (admin/advocate only)
 */
app.patch('/api/reports/:id/status', authenticateToken, requireRole('admin', 'advocate'), (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const incident = incidents.find(i => i.id === id);
  if (!incident) {
    return res.status(404).json({ error: 'Incident not found' });
  }

  const validStatuses = ['reported', 'in_review', 'resolved'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  incident.status = status;

  activityLogs.push({
    id: uuidv4(),
    type: 'admin',
    message: `Incident ${id} status changed to ${status} by ${req.user.name}`,
    timestamp: new Date().toISOString()
  });

  res.json({ success: true, incident });
});

/**
 * POST /api/simulateRing
 * Simulates a smart ring trigger event
 * 
 * Body: { triggerType: 'double_tap' | 'long_press', location }
 */
app.post('/api/simulateRing', authenticateToken, (req, res) => {
  const { triggerType, location } = req.body;

  // Log BLE simulation
  activityLogs.push({
    id: uuidv4(),
    type: 'ble',
    message: `Ring ${triggerType} detected - Emergency triggered`,
    timestamp: new Date().toISOString()
  });

  // Create emergency incident from ring
  const user = users.find(u => u.id === req.user.id);
  const newIncident = {
    id: uuidv4(),
    userId: req.user.id,
    userName: 'Anonymous',
    title: 'Ring Emergency Alert',
    description: `Emergency triggered via smart ring (${triggerType})`,
    incidentType: 'emergency',
    location: location || { lat: 40.7128, lng: -74.0060 },
    timestamp: new Date().toISOString(),
    status: 'reported',
    isAnonymous: true,
    multimedia: [],
    triggerSource: 'ring'
  };

  incidents.unshift(newIncident);

  console.log(`🔔 RING EMERGENCY: ${triggerType} from user ${req.user.id}`);

  res.json({ 
    success: true, 
    message: `Ring ${triggerType} processed`, 
    incident: newIncident,
    ringState 
  });
});

/**
 * GET /api/ring/status
 * Returns smart ring connection status and battery
 */
app.get('/api/ring/status', authenticateToken, (req, res) => {
  // Simulate battery drain
  ringState.battery = Math.max(0, ringState.battery - Math.random() * 0.5);
  ringState.lastSync = new Date().toISOString();
  
  res.json(ringState);
});

/**
 * POST /api/ring/connect
 * Simulates connecting/disconnecting the ring
 */
app.post('/api/ring/connect', authenticateToken, (req, res) => {
  const { connect } = req.body;
  ringState.connected = connect;
  
  activityLogs.push({
    id: uuidv4(),
    type: 'ble',
    message: `Ring ${connect ? 'connected' : 'disconnected'}`,
    timestamp: new Date().toISOString()
  });

  res.json({ success: true, ringState });
});

/**
 * GET /api/developer/logs
 * Returns activity logs for developer panel
 */
app.get('/api/developer/logs', authenticateToken, requireRole('developer', 'admin'), (req, res) => {
  res.json(activityLogs.slice(-50)); // Return last 50 logs
});

/**
 * GET /api/developer/metadata
 * Returns project metadata for developer panel
 */
app.get('/api/developer/metadata', authenticateToken, requireRole('developer', 'admin'), (req, res) => {
  res.json({
    projectName: 'Woman Safety App',
    version: '1.0.0-prototype',
    developers: ['Safety First Team', 'SQE Project Group'],
    createdAt: '2024-01-01',
    lastUpdated: new Date().toISOString(),
    environment: 'development',
    apiVersion: 'v1',
    features: [
      'JWT Authentication',
      'Panic Button',
      'Smart Ring Integration',
      'Real-time Location',
      'Incident Reporting',
      'Offline Storage',
      'Admin Dashboard',
      'Heatmap Visualization'
    ],
    stats: {
      totalUsers: users.length,
      totalIncidents: incidents.length,
      resolvedIncidents: incidents.filter(i => i.status === 'resolved').length,
      activeAlerts: incidents.filter(i => i.status === 'reported').length
    }
  });
});

/**
 * POST /api/developer/clearLogs
 * Clears activity logs (developer only)
 */
app.post('/api/developer/clearLogs', authenticateToken, requireRole('developer'), (req, res) => {
  activityLogs = [{
    id: uuidv4(),
    type: 'system',
    message: 'Logs cleared',
    timestamp: new Date().toISOString()
  }];
  res.json({ success: true, message: 'Logs cleared' });
});

/**
 * GET /api/stats
 * Returns dashboard statistics
 */
app.get('/api/stats', authenticateToken, (req, res) => {
  const stats = {
    totalIncidents: incidents.length,
    reportedCount: incidents.filter(i => i.status === 'reported').length,
    inReviewCount: incidents.filter(i => i.status === 'in_review').length,
    resolvedCount: incidents.filter(i => i.status === 'resolved').length,
    ringTriggers: incidents.filter(i => i.triggerSource === 'ring').length,
    appTriggers: incidents.filter(i => i.triggerSource === 'app').length,
    incidentTypes: {
      emergency: incidents.filter(i => i.incidentType === 'emergency').length,
      harassment: incidents.filter(i => i.incidentType === 'harassment').length,
      stalking: incidents.filter(i => i.incidentType === 'stalking').length,
      threat: incidents.filter(i => i.incidentType === 'threat').length,
      other: incidents.filter(i => !['emergency', 'harassment', 'stalking', 'threat'].includes(i.incidentType)).length
    }
  };
  res.json(stats);
});

// ============================================
// SERVER START
// ============================================

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║     🛡️  WOMAN SAFETY APP - MOCK BACKEND SERVER  🛡️        ║
║                                                           ║
║     Server running on: http://localhost:${PORT}             ║
║                                                           ║
║     Test Accounts:                                        ║
║     - victim@test.com / password123 (Victim)              ║
║     - advocate@test.com / password123 (Advocate)          ║
║     - admin@test.com / password123 (Admin)                ║
║     - developer@test.com / password123 (Developer)        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
  
  activityLogs.push({
    id: uuidv4(),
    type: 'system',
    message: 'Server started successfully',
    timestamp: new Date().toISOString()
  });
});
