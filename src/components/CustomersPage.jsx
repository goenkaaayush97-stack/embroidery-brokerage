import { useState, useMemo, useRef } from 'react'

const ITEMS_PER_PAGE = 25

function PlusIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function SearchIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function FilterIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  )
}

function ChevronLeftIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function ChevronRightIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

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

function XIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function EditIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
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

function UserIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

function PhoneIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function MapPinIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function ArrowUpDownIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="19 12 12 5 5 12" />
    </svg>
  )
}

function MoreHorizontalIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  )
}

const money = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n) || 0)

const emptyForm = () => ({
  name: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
})

export function CustomersPage({ customers, onCustomersChange, orders }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })
  const [toasts, setToasts] = useState([])

  const addToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4000)
  }

  const customerStats = useMemo(() => {
    return customers.map((c) => {
      const customerOrders = orders.filter((o) => o.customer === c.name)
      const totalOrders = customerOrders.length
      const totalSpent = customerOrders.reduce((sum, o) => sum + Number(o.quantity) * Number(o.price), 0)
      const totalPaid = customerOrders.reduce((sum, o) => sum + Number(o.paid || 0), 0)
      const pending = Math.max(0, totalSpent - totalPaid)
      const lastOrder = customerOrders.sort((a, b) => new Date(b.date) - new Date(a.date))[0]
      return {
        ...c,
        totalOrders,
        totalSpent,
        totalPaid,
        pending,
        lastOrderDate: lastOrder?.date || null,
      }
    })
  }, [customers, orders])

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    let filtered = customerStats
      .filter((c) => {
        if (!q) return true
        return [c.name, c.phone, c.email, c.address].join(' ').toLowerCase().includes(q)
      })
      .sort((a, b) => {
        const aVal = a[sortConfig.key]
        const bVal = b[sortConfig.key]
        if (aVal == null && bVal == null) return 0
        if (aVal == null) return 1
        if (bVal == null) return -1
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
      })

    return filtered
  }, [customerStats, search, sortConfig])

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return visible.slice(start, start + ITEMS_PER_PAGE)
  }, [visible, currentPage])

  const totalPages = Math.ceil(visible.length / ITEMS_PER_PAGE) || 1

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim()) return setError('Customer name is required.')
    if (form.phone && !/^[\d\s\-\+\(\)]{10,}$/.test(form.phone)) {
      return setError('Please enter a valid phone number (at least 10 digits).')
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return setError('Please enter a valid email address.')
    }
    setError('')

    const data = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      notes: form.notes.trim(),
    }

    if (editingId) {
      onCustomersChange((list) => list.map((c) => (c.id === editingId ? { ...c, ...data } : c)))
      addToast(`Customer "${data.name}" updated`, 'success')
    } else {
      const newId = `CUST-${Date.now().toString(36).toUpperCase()}`
      onCustomersChange((list) => [...list, { id: newId, ...data }])
      addToast(`Customer "${data.name}" added`, 'success')
    }
    setEditingId(null)
    setForm(emptyForm())
  }

  function startEdit(customer) {
    setEditingId(customer.id)
    setForm({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: customer.address,
      notes: customer.notes,
    })
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm())
    setError('')
  }

  function remove(customer) {
    const hasOrders = orders.some((o) => o.customer === customer.name)
    let msg = `Delete customer "${customer.name}"? This cannot be undone.`
    if (hasOrders) {
      msg += '\n\nThis customer has existing orders. Their orders will remain but the customer link will be removed.'
    }
    if (window.confirm(msg)) {
      onCustomersChange((list) => list.filter((c) => c.id !== customer.id))
      addToast(`Customer "${customer.name}" deleted`, 'warning')
      if (editingId === customer.id) cancelEdit()
    }
  }

  function handleSort(key) {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  function exportCSV() {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'Address', 'Notes', 'Total Orders', 'Total Spent', 'Total Paid', 'Pending', 'Last Order']
    const rows = visible.map((c) => [
      c.id,
      c.name,
      c.phone,
      c.email,
      c.address,
      c.notes,
      c.totalOrders,
      c.totalSpent,
      c.totalPaid,
      c.pending,
      c.lastOrderDate || '',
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

  function handleImport(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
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
        addToast('Failed to import CSV. Check file format.', 'error')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="customers-page">
      <div className="page-header">
        <div>
          <h2>Customers</h2>
          <p className="page-subtitle">Manage customer records and view order history</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingId(null); setForm(emptyForm()); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' })}}>
          <PlusIcon className="icon" aria-hidden="true" />
          New Customer
        </button>
      </div>

      {error && (
        <div className="toast toast-error" role="alert">
          <XIcon className="icon" aria-hidden="true" />
          <span>{error}</span>
          <button onClick={() => setError('')} aria-label="Dismiss"><XIcon className="icon" aria-hidden="true" /></button>
        </div>
      )}

      <div className="form-card card">
        <div className="card-header">
          <h3 className="card-title">{editingId ? `Edit Customer` : 'New Customer'}</h3>
          {editingId && (
            <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>
              <XIcon className="icon" aria-hidden="true" />
              Cancel
            </button>
          )}
        </div>
        <form onSubmit={handleSubmit} className="card-body" noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="cust-name">Name <span className="required">*</span></label>
              <input id="cust-name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Priya Sharma" required />
            </div>
            <div className="form-group">
              <label htmlFor="cust-phone">Phone</label>
              <input id="cust-phone" type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+91 98765 43210" />
            </div>
            <div className="form-group">
              <label htmlFor="cust-email">Email</label>
              <input id="cust-email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="priya@example.com" />
            </div>
            <div className="form-group full-width">
              <label htmlFor="cust-address">Address</label>
              <textarea id="cust-address" value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="Full address for delivery" rows="2" />
            </div>
            <div className="form-group full-width">
              <label htmlFor="cust-notes">Notes</label>
              <textarea id="cust-notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Preferences, special instructions, etc." rows="2" />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Save Changes' : 'Add Customer'}
            </button>
            {editingId && <button type="button" className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="list-card card">
        <div className="card-header">
          <div className="list-head">
            <h3 className="card-title">All Customers <span className="count">{visible.length}</span></h3>
          </div>
          <div className="filters-bar">
            <div className="filter-group search">
              <label htmlFor="cust-search">Search</label>
              <div className="search-input-wrapper">
                <SearchIcon className="icon" aria-hidden="true" />
                <input
                  id="cust-search"
                  type="search"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                  placeholder="Search name, phone, email, address…"
                  aria-label="Search customers"
                />
              </div>
            </div>
            <div className="filter-actions">
              <button className="btn btn-secondary" onClick={exportCSV}>
                <DownloadIcon className="icon" aria-hidden="true" />
                Export CSV
              </button>
              <label className="btn btn-secondary">
                <UploadIcon className="icon" aria-hidden="true" />
                Import CSV
                <input type="file" accept=".csv" onChange={handleImport} style={{ display: 'none' }} />
              </label>
            </div>
          </div>
        </div>

        <div className="card-body table-responsive">
          {visible.length === 0 ? (
            <div className="empty-state">
              <UserIcon className="empty-state-icon" aria-hidden="true" />
              <p className="empty-state-title">No customers found</p>
              <p className="empty-state-desc">Try adjusting your search, or add a new customer</p>
            </div>
          ) : (
            <>
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col" onClick={() => handleSort('name')} className="sortable">
                      Name <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('phone')} className="sortable">
                      Phone <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('email')} className="sortable">
                      Email <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col">Orders</th>
                    <th scope="col" onClick={() => handleSort('totalSpent')} className="sortable numeric">
                      Total Spent <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" className="numeric">Paid</th>
                    <th scope="col" onClick={() => handleSort('pending')} className="sortable numeric">
                      Pending <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('lastOrderDate')} className="sortable">
                      Last Order <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((c) => (
                    <tr key={c.id} className={editingId === c.id ? 'editing' : ''}>
                      <td>
                        <div className="customer-name-cell">
                          <div className="avatar">{c.name.charAt(0).toUpperCase()}</div>
                          <span>{c.name}</span>
                        </div>
                      </td>
                      <td>{c.phone || <span className="text-muted">—</span>}</td>
                      <td>{c.email || <span className="text-muted">—</span>}</td>
                      <td className="numeric">
                        <span className="badge badge-info">{c.totalOrders}</span>
                      </td>
                      <td className="numeric amount">{money(c.totalSpent)}</td>
                      <td className="numeric amount">{money(c.totalPaid)}</td>
                      <td className="numeric">
                        <span className={`amount ${c.pending > 0 ? 'due' : 'clear'}`}>{money(c.pending)}</span>
                      </td>
                      <td>{c.lastOrderDate || <span className="text-muted">—</span>}</td>
                      <td className="ops">
                        <button className="icon-btn" onClick={() => startEdit(c)} aria-label={`Edit ${c.name}`}><EditIcon className="icon" aria-hidden="true" /></button>
                        <button className="icon-btn danger" onClick={() => remove(c)} aria-label={`Delete ${c.name}`}><TrashIcon className="icon" aria-hidden="true" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeftIcon className="icon" aria-hidden="true" />
                  </button>
                  <span className="pagination-info" aria-live="polite">
                    Page {currentPage} of {totalPages} ({visible.length} customers)
                  </span>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                  >
                    <ChevronRightIcon className="icon" aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`} role="alert">
          <span>{toast.message}</span>
          <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))} aria-label="Dismiss"><XIcon className="icon" aria-hidden="true" /></button>
        </div>
      ))}
    </div>
  )
}