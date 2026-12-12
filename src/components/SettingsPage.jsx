import { useState, useEffect } from 'react'

function DownloadIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

function UploadIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  )
}

function TrashIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

function ShieldIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function DatabaseIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  )
}

function PaletteIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r="2.5" />
      <circle cx="18.5" cy="10.5" r="2.5" />
      <circle cx="10.5" cy="18.5" r="2.5" />
      <path d="M13.5 9c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5" />
      <path d="M21 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7l-4-4z" />
    </svg>
  )
}

function InfoIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
}

function CheckCircleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}

function XCircleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  )
}

function ExternalLinkIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

const STORAGE_KEY = 'embroidery-brokerage-orders-v1'
const CUSTOMERS_KEY = 'embroidery-brokerage-customers-v1'
const SETTINGS_KEY = 'embroidery-brokerage-settings-v1'

export function SettingsPage({ theme, setTheme, orders, customers, onOrdersChange, onCustomersChange }) {
  const [activeTab, setActiveTab] = useState('general')
  const [toasts, setToasts] = useState([])
  const [storageInfo, setStorageInfo] = useState({ used: 0, total: 5242880, percent: 0 })
  const [backupData, setBackupData] = useState(null)

  const addToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000)
  }

  useEffect(() => {
    try {
      const ordersData = localStorage.getItem(STORAGE_KEY)
      const customersData = localStorage.getItem(CUSTOMERS_KEY)
      const settingsData = localStorage.getItem(SETTINGS_KEY)
      let used = 0
      if (ordersData) used += new Blob([ordersData]).size
      if (customersData) used += new Blob([customersData]).size
      if (settingsData) used += new Blob([settingsData]).size
      const total = 5 * 1024 * 1024
      setStorageInfo({ used, total, percent: Math.round((used / total) * 100) })
    } catch (e) {
      setStorageInfo({ used: 0, total: 5242880, percent: 0 })
    }
  }, [orders, customers])

  function exportAllData() {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      orders: orders,
      customers: customers,
      settings: { theme },
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `embroidery-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    addToast('Complete backup exported', 'success')
  }

  function handleBackupImport(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result)
        if (!data.orders || !data.customers) {
          throw new Error('Invalid backup format')
        }
        setBackupData(data)
        addToast('Backup loaded. Click "Restore" to apply.', 'info')
      } catch (err) {
        addToast('Invalid backup file. Please select a valid .json backup.', 'error')
      }
    }
    reader.readAsText(file)
  }

  function restoreBackup() {
    if (!backupData) return
    if (!window.confirm('This will REPLACE all current data with the backup. Are you sure?')) return

    onOrdersChange(() => backupData.orders)
    onCustomersChange(() => backupData.customers)
    if (backupData.settings?.theme) {
      setTheme(backupData.settings.theme)
    }
    setBackupData(null)
    addToast('Data restored from backup', 'success')
  }

  function clearAllData() {
    if (!window.confirm('This will DELETE ALL orders and customers. This CANNOT be undone. Are you absolutely sure?')) return
    if (!window.confirm('Last chance: Type "DELETE" in the next prompt to confirm.')) return
    const input = prompt('Type "DELETE" to confirm:')
    if (input !== 'DELETE') {
      addToast('Deletion cancelled', 'info')
      return
    }

    onOrdersChange(() => [])
    onCustomersChange(() => [])
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(CUSTOMERS_KEY)
    addToast('All data cleared', 'warning')
  }

  function exportOrdersCSV() {
    const headers = ['Order ID', 'Customer', 'Design', 'Quantity', 'Date', 'Status', 'Price/Piece', 'Total', 'Paid', 'Pending']
    const rows = orders.map((o) => [
      o.id,
      o.customer,
      o.design,
      o.quantity,
      o.date,
      o.status,
      o.price,
      Number(o.quantity) * Number(o.price),
      o.paid,
      Math.max(0, Number(o.quantity) * Number(o.price) - Number(o.paid || 0)),
    ])
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `embroidery-orders-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    addToast('Orders exported to CSV', 'success')
  }

  function exportCustomersCSV() {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'Address', 'Notes']
    const rows = customers.map((c) => [
      c.id,
      c.name,
      c.phone,
      c.email,
      c.address,
      c.notes,
    ])
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `embroidery-customers-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    addToast('Customers exported to CSV', 'success')
  }

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h2>Settings</h2>
          <p className="page-subtitle">Manage preferences, data, and application settings</p>
        </div>
      </div>

      <div className="settings-layout">
        <nav className="settings-nav card" aria-label="Settings categories">
          <ul>
            <li>
              <button
                className={`nav-item ${activeTab === 'general' ? 'active' : ''}`}
                onClick={() => setActiveTab('general')}
              >
                <PaletteIcon className="icon" aria-hidden="true" />
                <span>Appearance</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'data' ? 'active' : ''}`}
                onClick={() => setActiveTab('data')}
              >
                <DatabaseIcon className="icon" aria-hidden="true" />
                <span>Data Management</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'backup' ? 'active' : ''}`}
                onClick={() => setActiveTab('backup')}
              >
                <DownloadIcon className="icon" aria-hidden="true" />
                <span>Backup & Restore</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'danger' ? 'active' : ''}`}
                onClick={() => setActiveTab('danger')}
              >
                <TrashIcon className="icon" aria-hidden="true" />
                <span>Danger Zone</span>
              </button>
            </li>
            <li>
              <button
                className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                <InfoIcon className="icon" aria-hidden="true" />
                <span>About</span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="settings-content">
          {activeTab === 'general' && (
            <div className="settings-panel card">
              <div className="card-header">
                <h3 className="card-title">Appearance</h3>
              </div>
              <div className="card-body">
                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Theme</h4>
                    <p>Choose your preferred color scheme</p>
                  </div>
                  <div className="theme-options" role="radiogroup" aria-label="Theme selection">
                    {['light', 'dark', 'system'].map((t) => (
                      <label key={t} className={`theme-option ${theme === t ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="theme"
                          value={t}
                          checked={theme === t}
                          onChange={(e) => setTheme(e.target.value)}
                        />
                        <div className="theme-option-content">
                          <span className="theme-icon">
                            {t === 'light' && <span>☀️</span>}
                            {t === 'dark' && <span>🌙</span>}
                            {t === 'system' && <span>💻</span>}
                          </span>
                          <span className="theme-label">{t.charAt(0).toUpperCase() + t.slice(1)}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Currency Format</h4>
                    <p>Indian Rupee (₹) with no decimal places</p>
                  </div>
                  <div className="setting-value">
                    <code>INR, Maximum 0 decimal places</code>
                  </div>
                </div>

                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Date Format</h4>
                    <p>ISO 8601 (YYYY-MM-DD)</p>
                  </div>
                  <div className="setting-value">
                    <code>YYYY-MM-DD</code>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="settings-panel card">
              <div className="card-header">
                <h3 className="card-title">Data Management</h3>
              </div>
              <div className="card-body">
                <div className="storage-info">
                  <div className="storage-bar">
                    <div
                      className="storage-fill"
                      style={{ width: `${storageInfo.percent}%` }}
                      role="progressbar"
                      aria-valuenow={storageInfo.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <div className="storage-stats">
                    <span>Used: {formatBytes(storageInfo.used)} / {formatBytes(storageInfo.total)}</span>
                    <span>{storageInfo.percent}% of localStorage quota</span>
                  </div>
                </div>

                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Orders</h4>
                    <p>{orders.length} orders stored locally</p>
                  </div>
                  <button className="btn btn-secondary" onClick={exportOrdersCSV}>
                    <DownloadIcon className="icon" aria-hidden="true" />
                    Export Orders CSV
                  </button>
                </div>

                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Customers</h4>
                    <p>{customers.length} customers stored locally</p>
                  </div>
                  <button className="btn btn-secondary" onClick={exportCustomersCSV}>
                    <DownloadIcon className="icon" aria-hidden="true" />
                    Export Customers CSV
                  </button>
                </div>

                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Import Data</h4>
                    <p>Import orders or customers from CSV files</p>
                  </div>
                  <div className="import-buttons">
                    <label className="btn btn-secondary">
                      <UploadIcon className="icon" aria-hidden="true" />
                      Import Orders CSV
                      <input type="file" accept=".csv" style={{ display: 'none' }} onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const reader = new FileReader()
                        reader.onload = (event) => {
                          try {
                            const text = event.target.result
                            const lines = text.trim().split('\n')
                            const headers = lines[0].split(',').map((h) => h.replace(/"/g, '').trim())
                            const imported = lines.slice(1).map((line) => {
                              const values = line.split(',').map((v) => v.replace(/"/g, '').trim())
                              const obj = {}
                              headers.forEach((h, i) => { obj[h] = values[i] })
                              return {
                                id: obj['Order ID'] || `EB-${Date.now().toString(36).toUpperCase()}`,
                                customer: obj['Customer'],
                                design: obj['Design'],
                                quantity: parseInt(obj['Quantity']) || 1,
                                date: obj['Date'] || new Date().toISOString().slice(0, 10),
                                status: obj['Status'] || 'Pending',
                                price: parseFloat(obj['Price/Piece']) || 0,
                                paid: parseFloat(obj['Paid']) || 0,
                                image: null,
                              }
                            }).filter((o) => o.customer && o.design)
                            onOrdersChange((list) => [...imported, ...list])
                            addToast(`Imported ${imported.length} orders`, 'success')
                          } catch (err) {
                            addToast('Failed to import orders CSV', 'error')
                          }
                        }
                        reader.readAsText(file)
                      }} />
                    </label>
                    <label className="btn btn-secondary">
                      <UploadIcon className="icon" aria-hidden="true" />
                      Import Customers CSV
                      <input type="file" accept=".csv" style={{ display: 'none' }} onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const reader = new FileReader()
                        reader.onload = (event) => {
                          try {
                            const text = event.target.result
                            const lines = text.trim().split('\n')
                            const headers = lines[0].split(',').map((h) => h.replace(/"/g, '').trim())
                            const imported = lines.slice(1).map((line) => {
                              const values = line.split(',').map((v) => v.replace(/"/g, '').trim())
                              const obj = {}
                              headers.forEach((h, i) => { obj[h] = values[i] })
                              return {
                                id: obj['ID'] || `CUST-${Date.now().toString(36).toUpperCase()}`,
                                name: obj['Name'],
                                phone: obj['Phone'] || '',
                                email: obj['Email'] || '',
                                address: obj['Address'] || '',
                                notes: obj['Notes'] || '',
                              }
                            }).filter((c) => c.name)
                            onCustomersChange((list) => [...imported, ...list])
                            addToast(`Imported ${imported.length} customers`, 'success')
                          } catch (err) {
                            addToast('Failed to import customers CSV', 'error')
                          }
                        }
                        reader.readAsText(file)
                      }} />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="settings-panel card">
              <div className="card-header">
                <h3 className="card-title">Backup & Restore</h3>
              </div>
              <div className="card-body">
                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Full Backup</h4>
                    <p>Export all orders, customers, and settings as a single JSON file</p>
                  </div>
                  <button className="btn btn-primary" onClick={exportAllData}>
                    <DownloadIcon className="icon" aria-hidden="true" />
                    Export Complete Backup
                  </button>
                </div>

                <div className="divider" />

                <div className="setting-group">
                  <div className="setting-info">
                    <h4>Restore from Backup</h4>
                    <p>Select a previously exported JSON backup file to restore all data</p>
                  </div>
                  <label className="btn btn-secondary">
                    <UploadIcon className="icon" aria-hidden="true" />
                    Choose Backup File
                    <input type="file" accept=".json" onChange={handleBackupImport} style={{ display: 'none' }} />
                  </label>
                  {backupData && (
                    <div className="backup-preview">
                      <p>Backup loaded: <strong>{new Date(backupData.exportedAt).toLocaleString()}</strong></p>
                      <p>Orders: {backupData.orders?.length || 0} | Customers: {backupData.customers?.length || 0}</p>
                      <button className="btn btn-warning" onClick={restoreBackup}>
                        <ShieldIcon className="icon" aria-hidden="true" />
                        Restore This Backup
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'danger' && (
            <div className="settings-panel card danger">
              <div className="card-header">
                <h3 className="card-title">Danger Zone</h3>
              </div>
              <div className="card-body">
                <div className="danger-item">
                  <div className="danger-info">
                    <h4>Clear All Data</h4>
                    <p>Permanently delete ALL orders and customers from localStorage. This action cannot be undone.</p>
                  </div>
                  <button className="btn btn-danger" onClick={clearAllData}>
                    <TrashIcon className="icon" aria-hidden="true" />
                    Delete Everything
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="settings-panel card">
              <div className="card-header">
                <h3 className="card-title">About</h3>
              </div>
              <div className="card-body">
                <div className="about-info">
                  <div className="app-icon">🧵</div>
                  <h4>Embroidery Brokerage Manager</h4>
                  <p className="version">Version 2.0.0</p>
                  <p className="description">
                    A professional business management system for embroidery brokers.
                    Track orders, manage customers, monitor payments, and generate reports.
                  </p>
                  <div className="tech-stack">
                    <h5>Built with</h5>
                    <ul>
                      <li>React 19 + Vite 8</li>
                      <li>localStorage for data persistence</li>
                      <li>CSS Custom Properties for theming</li>
                      <li>SVG-based charts (no external dependencies)</li>
                    </ul>
                  </div>
                  <div className="links">
                    <a href="https://github.com/goenkaaayush97-stack/embroidery-brokerage" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      <ExternalLinkIcon className="icon" aria-hidden="true" />
                      GitHub Repository
                    </a>
                    <a href="https://embroidery-brokerage.netlify.app" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      <ExternalLinkIcon className="icon" aria-hidden="true" />
                      Live Demo
                    </a>
                  </div>
                  <p className="copyright">
                    © 2026 Embroidery Brokerage Manager. All rights reserved.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`} role="alert">
          <span>{toast.message}</span>
          <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))} aria-label="Dismiss">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}