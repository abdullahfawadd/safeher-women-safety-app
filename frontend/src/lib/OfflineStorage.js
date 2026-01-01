/**
 * Offline Storage Module
 * 
 * Handles IndexedDB operations for offline incident storage.
 * Reports are queued when offline and automatically synced when online.
 */

import { openDB } from 'idb';
import { generateId, isOnline as checkOnline } from './utils';

// Re-export isOnline for components that import from this module
export const isOnline = checkOnline;

const DB_NAME = 'WomanSafetyApp';
const DB_VERSION = 1;
const STORE_REPORTS = 'offline_reports';
const STORE_LOGS = 'activity_logs';

/**
 * Initialize IndexedDB database
 * Creates object stores for reports and logs
 */
const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Create store for offline reports
      if (!db.objectStoreNames.contains(STORE_REPORTS)) {
        const reportsStore = db.createObjectStore(STORE_REPORTS, { keyPath: 'id' });
        reportsStore.createIndex('timestamp', 'timestamp');
        reportsStore.createIndex('synced', 'synced');
      }
      
      // Create store for activity logs
      if (!db.objectStoreNames.contains(STORE_LOGS)) {
        const logsStore = db.createObjectStore(STORE_LOGS, { keyPath: 'id' });
        logsStore.createIndex('timestamp', 'timestamp');
      }
    },
  });
};

// ============================================
// OFFLINE REPORTS
// ============================================

/**
 * Save a report to offline storage
 * Used when device is offline or API call fails
 * 
 * @param {object} report - Report data to save
 * @returns {Promise<object>} Saved report with offline ID
 */
export const saveOfflineReport = async (report) => {
  const db = await initDB();
  
  const offlineReport = {
    id: generateId(),
    ...report,
    timestamp: new Date().toISOString(),
    synced: false,
    createdOffline: true,
  };
  
  await db.put(STORE_REPORTS, offlineReport);
  
  // Log the offline save
  await saveLog({
    type: 'offline',
    message: `Report saved offline: ${report.title || 'Emergency Alert'}`,
  });
  
  return offlineReport;
};

/**
 * Get all unsynced offline reports
 * @returns {Promise<Array>} Array of unsynced reports
 */
export const getUnsyncedReports = async () => {
  const db = await initDB();
  const tx = db.transaction(STORE_REPORTS, 'readonly');
  const store = tx.objectStore(STORE_REPORTS);
  const index = store.index('synced');
  
  return index.getAll(IDBKeyRange.only(false));
};

/**
 * Get all offline reports
 * @returns {Promise<Array>} Array of all offline reports
 */
export const getAllOfflineReports = async () => {
  const db = await initDB();
  return db.getAll(STORE_REPORTS);
};

/**
 * Mark a report as synced
 * @param {string} id - Report ID
 */
export const markReportSynced = async (id) => {
  const db = await initDB();
  const report = await db.get(STORE_REPORTS, id);
  
  if (report) {
    report.synced = true;
    report.syncedAt = new Date().toISOString();
    await db.put(STORE_REPORTS, report);
  }
};

/**
 * Delete a synced report from offline storage
 * @param {string} id - Report ID
 */
export const deleteOfflineReport = async (id) => {
  const db = await initDB();
  await db.delete(STORE_REPORTS, id);
};

/**
 * Clear all synced reports from offline storage
 */
export const clearSyncedReports = async () => {
  const db = await initDB();
  const allReports = await db.getAll(STORE_REPORTS);
  
  for (const report of allReports) {
    if (report.synced) {
      await db.delete(STORE_REPORTS, report.id);
    }
  }
};

// ============================================
// SYNC MANAGER
// ============================================

/**
 * Sync all offline reports to server
 * Called when device comes online
 * 
 * @param {Function} submitFn - API function to submit reports
 * @returns {Promise<{synced: number, failed: number}>}
 */
export const syncOfflineReports = async (submitFn) => {
  if (!checkOnline()) {
    return { synced: 0, failed: 0, message: 'Device is offline' };
  }
  
  const unsyncedReports = await getUnsyncedReports();
  let synced = 0;
  let failed = 0;
  
  for (const report of unsyncedReports) {
    try {
      // Remove offline-specific fields before syncing
      const { id, synced: _, createdOffline, syncedAt, ...reportData } = report;
      
      await submitFn(reportData);
      await markReportSynced(id);
      synced++;
      
      await saveLog({
        type: 'sync',
        message: `Report synced: ${report.title || 'Emergency Alert'}`,
      });
    } catch (error) {
      failed++;
      await saveLog({
        type: 'error',
        message: `Failed to sync report: ${error.message}`,
      });
    }
  }
  
  return { synced, failed };
};

// ============================================
// ACTIVITY LOGS
// ============================================

/**
 * Save an activity log entry
 * @param {object} log - Log entry data
 */
export const saveLog = async (log) => {
  const db = await initDB();
  
  const logEntry = {
    id: generateId(),
    ...log,
    timestamp: new Date().toISOString(),
  };
  
  await db.put(STORE_LOGS, logEntry);
  return logEntry;
};

/**
 * Get all activity logs
 * @param {number} limit - Maximum number of logs to return
 * @returns {Promise<Array>} Array of log entries
 */
export const getLogs = async (limit = 100) => {
  const db = await initDB();
  const allLogs = await db.getAll(STORE_LOGS);
  
  // Sort by timestamp descending and limit
  return allLogs
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, limit);
};

/**
 * Clear all activity logs
 */
export const clearLogs = async () => {
  const db = await initDB();
  const tx = db.transaction(STORE_LOGS, 'readwrite');
  await tx.objectStore(STORE_LOGS).clear();
};

// ============================================
// STORAGE INFO
// ============================================

/**
 * Get storage statistics
 * @returns {Promise<object>} Storage stats
 */
export const getStorageStats = async () => {
  const db = await initDB();
  const reports = await db.getAll(STORE_REPORTS);
  const logs = await db.getAll(STORE_LOGS);
  
  return {
    totalReports: reports.length,
    unsyncedReports: reports.filter(r => !r.synced).length,
    syncedReports: reports.filter(r => r.synced).length,
    totalLogs: logs.length,
  };
};

// ============================================
// NETWORK STATUS LISTENER
// ============================================

/**
 * Setup network status listeners
 * Triggers sync when device comes online
 * 
 * @param {Function} onOnline - Callback when device comes online
 * @param {Function} onOffline - Callback when device goes offline
 */
export const setupNetworkListeners = (onOnline, onOffline) => {
  window.addEventListener('online', () => {
    console.log('[OfflineStorage] Device online - triggering sync');
    if (onOnline) onOnline();
  });
  
  window.addEventListener('offline', () => {
    console.log('[OfflineStorage] Device offline - reports will be queued');
    if (onOffline) onOffline();
  });
};

export default {
  saveOfflineReport,
  getUnsyncedReports,
  getAllOfflineReports,
  markReportSynced,
  deleteOfflineReport,
  clearSyncedReports,
  syncOfflineReports,
  saveLog,
  getLogs,
  clearLogs,
  getStorageStats,
  setupNetworkListeners,
};
