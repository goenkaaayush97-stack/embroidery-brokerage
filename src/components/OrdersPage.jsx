import { useState, useMemo, useEffect, useRef } from 'react'

const STATUSES = ['Pending', 'In Progress', 'Ready', 'Delivered', 'Cancelled']
const PAYMENT_FILTERS = ['All payments', 'Paid', 'Partially paid', 'Unpaid']
const MAX_PHOTO_BYTES = 2 * 1024 * 1024
const ITEMS_PER_PAGE = 25

const today = () => new Date().toISOString().slice(0, 10)

const money = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n) || 0)

const orderTotal = (o) => Number(o.quantity) * Number(o.price)

const pendingOf = (o) => Math.max(0, orderTotal(o) - Number(o.paid))

const paymentLabel = (o) => {
  if (pendingOf(o) <= 0) return 'Paid'
  return Number(o.paid) > 0 ? 'Partly paid' : 'Unpaid'
}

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

function ChevronDownIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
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

function EyeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function MoreVerticalIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  )
}

function LoaderIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}>
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" opacity="1" />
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

const emptyForm = () => ({
  customer: '',
  design: '',
  quantity: 1,
  date: today(),
  status: 'Pending',
  price: '',
  paid: '',
  image: null,
})

export function OrdersPage({ orders, onOrdersChange }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [paymentFilter, setPaymentFilter] = useState('All payments')
  const [error, setError] = useState('')
  const [lightbox, setLightbox] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' })
  const [showFilters, setShowFilters] = useState(false)
  const [toasts, setToasts] = useState([])
  const fileInputRef = useRef(null)

  const addToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4000)
  }

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    let filtered = orders
      .filter((o) => {
        if (statusFilter !== 'All statuses' && o.status !== statusFilter) return false
        if (paymentFilter !== 'All payments') {
          const label = paymentFilter === 'Partially paid' ? 'Partly paid' : paymentFilter
          if (paymentLabel(o) !== label) return false
        }
        if (!q) return true
        return [o.id, o.customer, o.design].join(' ').toLowerCase().includes(q)
      })
      .sort((a, b) => {
        const aVal = a[sortConfig.key]
        const bVal = b[sortConfig.key]
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
        return 0
      })

    return filtered
  }, [orders, search, statusFilter, paymentFilter, sortConfig])

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return visible.slice(start, start + ITEMS_PER_PAGE)
  }, [visible, currentPage])

  const totalPages = Math.ceil(visible.length / ITEMS_PER_PAGE) || 1

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  function handleImageChange(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file for the design photo.')
      return
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError('That photo is too large. Please choose an image under 2 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => set('image', reader.result)
    reader.onerror = () => setError('Could not read that photo. Please try another image.')
    reader.readAsDataURL(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const price = Number(form.price)
    const paid = Number(form.paid || 0)
    const quantity = Math.max(1, parseInt(form.quantity, 10) || 1)
    const totalPrice = quantity * price
    if (!form.customer.trim()) return setError('Customer name is required.')
    if (!form.design.trim()) return setError('Design is required.')
    if (!form.date) return setError('Date is required.')
    if (!(price > 0)) return setError('Price per piece must be greater than 0.')
    if (paid < 0 || paid > totalPrice) return setError('Amount paid cannot be more than the total order value.')
    setError('')

    const data = {
      customer: form.customer.trim(),
      design: form.design.trim(),
      quantity,
      date: form.date,
      status: form.status,
      price,
      paid,
      image: form.image || null,
    }

    if (editingId) {
      onOrdersChange((list) => list.map((o) => (o.id === editingId ? { ...o, ...data } : o)))
      addToast(`Order ${editingId} updated successfully`, 'success')
    } else {
      const newId = nextOrderId(orders)
      onOrdersChange((list) => [{ id: newId, ...data }, ...list])
      addToast(`Order ${newId} created successfully`, 'success')
    }
    setEditingId(null)
    setForm(emptyForm())
  }

  function nextOrderId(list) {
    const nums = list
      .map((o) => parseInt(String(o.id).replace(/\D/g, ''), 10))
      .filter((n) => !Number.isNaN(n))
    return `EB-${(nums.length ? Math.max(...nums) : 1000) + 1}`
  }

  function startEdit(order) {
    setEditingId(order.id)
    setForm({
      customer: order.customer,
      design: order.design,
      quantity: order.quantity,
      date: order.date,
      status: order.status,
      price: String(order.price),
      paid: String(order.paid),
      image: order.image || null,
    })
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEdit() {
    setEditingId(null)
    setForm(emptyForm())
    setError('')
  }

  function remove(order) {
    if (window.confirm(`Delete order ${order.id} for ${order.customer}? This cannot be undone.`)) {
      onOrdersChange((list) => list.filter((o) => o.id !== order.id))
      addToast(`Order ${order.id} deleted`, 'warning')
      if (editingId === order.id) cancelEdit()
      if (lightbox?.id === order.id) setLightbox(null)
    }
  }

  function handleSort(key) {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }))
  }

  function exportCSV() {
    const headers = ['Order ID', 'Customer', 'Design', 'Quantity', 'Date', 'Status', 'Price/Piece', 'Total', 'Paid', 'Pending', 'Payment Status']
    const rows = visible.map((o) => [
      o.id,
      o.customer,
      o.design,
      o.quantity,
      o.date,
      o.status,
      o.price,
      orderTotal(o),
      o.paid,
      pendingOf(o),
      paymentLabel(o),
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
            id: obj['Order ID'] || nextOrderId(orders),
            customer: obj['Customer'],
            design: obj['Design'],
            quantity: parseInt(obj['Quantity']) || 1,
            date: obj['Date'] || today(),
            status: obj['Status'] || 'Pending',
            price: parseFloat(obj['Price/Piece']) || 0,
            paid: parseFloat(obj['Paid']) || 0,
            image: null,
          }
        }).filter((o) => o.customer && o.design)
        onOrdersChange((list) => [...imported, ...list])
        addToast(`Imported ${imported.length} orders`, 'success')
      } catch (err) {
        addToast('Failed to import CSV. Check file format.', 'error')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="orders-page">
      <div className="page-header">
        <div>
          <h2>Orders Management</h2>
          <p className="page-subtitle">Create, edit, and track all embroidery orders</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingId(null); setForm(emptyForm()); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' })}}>
          <PlusIcon className="icon" aria-hidden="true" />
          New Order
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
          <h3 className="card-title">{editingId ? `Edit Order ${editingId}` : 'New Order'}</h3>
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
              <label htmlFor="customer">Customer name <span className="required">*</span></label>
              <input id="customer" value={form.customer} onChange={(e) => set('customer', e.target.value)} placeholder="e.g. Priya Sharma" required />
            </div>
            <div className="form-group">
              <label htmlFor="design">Design <span className="required">*</span></label>
              <input id="design" value={form.design} onChange={(e) => set('design', e.target.value)} placeholder="e.g. Floral kurta neckline" required />
            </div>
            <div className="form-group">
              <label htmlFor="design-photo">Design photo (optional)</label>
              <input
                id="design-photo"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                aria-label="Add design photo"
                ref={fileInputRef}
                style={{ display: 'none' }}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => fileInputRef.current?.click()}>
                <UploadIcon className="icon" aria-hidden="true" />
                Choose Photo
              </button>
            </div>
            {form.image && (
              <div className="form-group photo-preview-wrapper">
                <label>Preview</label>
                <div className="photo-preview">
                  <img src={form.image} alt="Selected design preview" />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => set('image', null)}>
                    <XIcon className="icon" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            )}
            <div className="form-group">
              <label htmlFor="quantity">Quantity</label>
              <input id="quantity" type="number" min="1" value={form.quantity} onChange={(e) => set('quantity', e.target.value)} />
            </div>
            <div className="form-group">
              <label htmlFor="date">Date <span className="required">*</span></label>
              <input id="date" type="date" value={form.date} onChange={(e) => set('date', e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select id="status" value={form.status} onChange={(e) => set('status', e.target.value)}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="price">Price per piece (₹) <span className="required">*</span></label>
              <input id="price" type="number" min="0" step="any" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="0" required />
            </div>
            <div className="form-group">
              <label htmlFor="paid">Paid so far (₹)</label>
              <input id="paid" type="number" min="0" step="any" value={form.paid} onChange={(e) => set('paid', e.target.value)} placeholder="0" />
            </div>
          </div>

          {Number(form.price) > 0 && (
            <p className="pending-hint">
              Pending balance: <strong>{money(Math.max(0, orderTotal({ quantity: form.quantity, price: form.price }) - Number(form.paid || 0)))}</strong>
            </p>
          )}

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Save Changes' : 'Add Order'}
            </button>
            {editingId && <button type="button" className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="list-card card">
        <div className="card-header">
          <div className="list-head">
            <h3 className="card-title">Orders <span className="count">{visible.length}</span></h3>
          </div>
          <div className="filters-bar">
            <div className="filter-group search">
              <label htmlFor="search">Search</label>
              <div className="search-input-wrapper">
                <SearchIcon className="icon" aria-hidden="true" />
                <input
                  id="search"
                  type="search"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1) }}
                  placeholder="Search customer, design or order ID…"
                  aria-label="Search orders"
                />
              </div>
            </div>
            <div className="filter-group">
              <label htmlFor="status-filter">Status</label>
              <select id="status-filter" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1) }} aria-label="Filter by status">
                <option>All statuses</option>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="payment-filter">Payment</label>
              <select id="payment-filter" value={paymentFilter} onChange={(e) => { setPaymentFilter(e.target.value); setCurrentPage(1) }} aria-label="Filter by payment">
                {PAYMENT_FILTERS.map((s) => <option key={s}>{s}</option>)}
              </select>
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
              <svg className="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M21 15V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v10" />
                <path d="M3 15l7 7 7-7" />
                <path d="M12 15v-6" />
              </svg>
              <p className="empty-state-title">No orders found</p>
              <p className="empty-state-desc">Try adjusting your search or filters, or create a new order</p>
            </div>
          ) : (
            <>
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col" onClick={() => handleSort('id')} className="sortable">
                      Order <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('customer')} className="sortable">
                      Customer <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('design')} className="sortable">
                      Design <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('quantity')} className="sortable numeric">
                      Qty <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('date')} className="sortable">
                      Date <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('status')} className="sortable">
                      Status <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" onClick={() => handleSort('price')} className="sortable numeric">
                      Price/Piece <ArrowUpDownIcon className="icon sort-icon" aria-hidden="true" />
                    </th>
                    <th scope="col" className="numeric">Total</th>
                    <th scope="col" className="numeric">Paid</th>
                    <th scope="col" className="numeric">Pending</th>
                    <th scope="col">Payment</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((o) => {
                    const pending = pendingOf(o)
                    return (
                      <tr key={o.id} className={editingId === o.id ? 'editing' : ''}>
                        <td className="id"><code>{o.id}</code></td>
                        <td>{o.customer}</td>
                        <td>
                          <div className="design-cell">
                            {o.image ? (
                              <img
                                src={o.image}
                                alt={`Design photo for ${o.design}`}
                                className="thumb"
                                onClick={() => setLightbox(o)}
                                title="Click to view photo"
                              />
                            ) : (
                              <span className="thumb-placeholder" aria-hidden="true">🧵</span>
                            )}
                            <span>{o.design}</span>
                          </div>
                        </td>
                        <td className="numeric">{o.quantity}</td>
                        <td>{o.date}</td>
                        <td><span className={`badge badge-${o.status.toLowerCase().replace(' ', '-')}`}>{o.status}</span></td>
                        <td className="numeric amount">{money(o.price)}</td>
                        <td className="numeric amount">{money(orderTotal(o))}</td>
                        <td className="numeric amount">{money(o.paid)}</td>
                        <td className="numeric">
                          <span className={`amount ${pending > 0 ? 'due' : 'clear'}`}>{money(pending)}</span>
                        </td>
                        <td><span className="pay-label">{paymentLabel(o)}</span></td>
                        <td className="ops">
                          <button className="icon-btn" onClick={() => startEdit(o)} aria-label={`Edit ${o.id}`}><EditIcon className="icon" aria-hidden="true" /></button>
                          <button className="icon-btn" onClick={() => setLightbox(o)} aria-label={`View photo for ${o.id}`}><EyeIcon className="icon" aria-hidden="true" /></button>
                          <button className="icon-btn danger" onClick={() => remove(o)} aria-label={`Delete ${o.id}`}><TrashIcon className="icon" aria-hidden="true" /></button>
                        </td>
                      </tr>
                    )
                  })}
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
                    Page {currentPage} of {totalPages} ({visible.length} orders)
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

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Design photo" onClick={() => setLightbox(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.image} alt={`Design photo for ${lightbox.design}`} />
            <p><strong>{lightbox.id}</strong> · {lightbox.design} — {lightbox.customer}</p>
            <button type="button" className="btn btn-primary" onClick={() => setLightbox(null)}>Close</button>
          </div>
        </div>
      )}

      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`} role="alert">
          <span>{toast.message}</span>
          <button onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))} aria-label="Dismiss"><XIcon className="icon" aria-hidden="true" /></button>
        </div>
      ))}
    </div>
  )
}