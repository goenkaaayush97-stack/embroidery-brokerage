import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'embroidery-brokerage-orders-v1'
const STATUSES = ['Pending', 'In Progress', 'Ready', 'Delivered', 'Cancelled']
const PAYMENT_FILTERS = ['All payments', 'Paid', 'Partially paid', 'Unpaid']
const MAX_PHOTO_BYTES = 2 * 1024 * 1024

const today = () => new Date().toISOString().slice(0, 10)

const SEED = [
  { id: 'EB-1001', customer: 'Priya Sharma', design: 'Floral kurta neckline', quantity: 12, date: '2026-12-01', status: 'Delivered', price: 1500, paid: 18000, image: null },
  { id: 'EB-1002', customer: 'Sunita Traders', design: 'Logo patches, chest', quantity: 200, date: '2026-12-03', status: 'In Progress', price: 200, paid: 20000, image: null },
  { id: 'EB-1003', customer: 'Aarav Fashion', design: 'Wedding lehenga border', quantity: 1, date: '2026-12-05', status: 'Ready', price: 25000, paid: 10000, image: null },
  { id: 'EB-1004', customer: 'Meena Boutique', design: 'Saree blouse motifs', quantity: 25, date: '2026-12-08', status: 'Pending', price: 380, paid: 0, image: null },
  { id: 'EB-1005', customer: 'Kavya Studio', design: 'Kids frock embroidery', quantity: 30, date: '2026-12-10', status: 'Pending', price: 400, paid: 5000, image: null },
]

const money = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n) || 0)

const orderTotal = (o) => Number(o.quantity) * Number(o.price)

const pendingOf = (o) => Math.max(0, orderTotal(o) - Number(o.paid))

const paymentLabel = (o) => {
  if (pendingOf(o) <= 0) return 'Paid'
  return Number(o.paid) > 0 ? 'Partly paid' : 'Unpaid'
}

function loadOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return SEED
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : SEED
  } catch {
    return SEED
  }
}

function nextOrderId(orders) {
  const nums = orders
    .map((o) => parseInt(String(o.id).replace(/\D/g, ''), 10))
    .filter((n) => !Number.isNaN(n))
  return `EB-${(nums.length ? Math.max(...nums) : 1000) + 1}`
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

function App() {
  const [orders, setOrders] = useState(loadOrders)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [paymentFilter, setPaymentFilter] = useState('All payments')
  const [error, setError] = useState('')
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
    } catch {
      // storage unavailable or full — app still works in-memory
    }
  }, [orders])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  const stats = useMemo(() => {
    const active = orders.filter((o) => o.status !== 'Cancelled')
    return {
      totalOrders: active.length,
      totalValue: active.reduce((s, o) => s + orderTotal(o), 0),
      collected: active.reduce((s, o) => s + Number(o.paid), 0),
      pendingBalance: active.reduce((s, o) => s + pendingOf(o), 0),
      inProgress: orders.filter((o) => o.status === 'Pending' || o.status === 'In Progress').length,
    }
  }, [orders])

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return orders
      .filter((o) => {
        if (statusFilter !== 'All statuses' && o.status !== statusFilter) return false
        if (paymentFilter !== 'All payments') {
          const label =
            paymentFilter === 'Partially paid' ? 'Partly paid' : paymentFilter
          if (paymentLabel(o) !== label) return false
        }
        if (!q) return true
        return [o.id, o.customer, o.design].join(' ').toLowerCase().includes(q)
      })
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  }, [orders, search, statusFilter, paymentFilter])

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
      setOrders((list) => list.map((o) => (o.id === editingId ? { ...o, ...data } : o)))
    } else {
      setOrders((list) => [{ id: nextOrderId(list), ...data }, ...list])
    }
    setEditingId(null)
    setForm(emptyForm())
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
      setOrders((list) => list.filter((o) => o.id !== order.id))
      if (editingId === order.id) cancelEdit()
      if (lightbox?.id === order.id) setLightbox(null)
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">🧵 Brokerage Records</p>
          <h1>Embroidery Orders</h1>
          <p className="subtitle">Track every order, payment and pending balance in one place.</p>
        </div>
        <div className="hero-stitch" aria-hidden="true">✿ ❀ ✿</div>
      </header>

      <section className="stats" aria-label="Summary">
        <div className="stat"><span>Total orders</span><strong>{stats.totalOrders}</strong></div>
        <div className="stat"><span>Order value</span><strong>{money(stats.totalValue)}</strong></div>
        <div className="stat ok"><span>Collected</span><strong>{money(stats.collected)}</strong></div>
        <div className="stat warn"><span>Pending balance</span><strong>{money(stats.pendingBalance)}</strong></div>
        <div className="stat"><span>To complete</span><strong>{stats.inProgress}</strong></div>
      </section>

      <main className="layout">
        <section className="panel form-panel">
          <h2>{editingId ? `Edit order ${editingId}` : 'New order'}</h2>
          <form onSubmit={handleSubmit} noValidate>
            <label>
              Customer name *
              <input value={form.customer} onChange={(e) => set('customer', e.target.value)} placeholder="e.g. Priya Sharma" />
            </label>
            <label>
              Design *
              <input value={form.design} onChange={(e) => set('design', e.target.value)} placeholder="e.g. Floral kurta neckline" />
            </label>
            <label>
              Design photo (optional)
              <input type="file" accept="image/*" onChange={handleImageChange} aria-label="Add design photo" />
            </label>
            {form.image ? (
              <div className="photo-preview">
                <img src={form.image} alt="Selected design preview" />
                <button type="button" onClick={() => set('image', null)}>Remove photo</button>
              </div>
            ) : (
              <p className="hint">Attach a photo of the design so you can recognise the order at a glance. JPG or PNG, under 2 MB.</p>
            )}
            <div className="row">
              <label>
                Quantity
                <input type="number" min="1" value={form.quantity} onChange={(e) => set('quantity', e.target.value)} />
              </label>
              <label>
                Date *
                <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} />
              </label>
            </div>
            <label>
              Status
              <select value={form.status} onChange={(e) => set('status', e.target.value)}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <div className="row">
              <label>
                Price per piece (₹) *
                <input type="number" min="0" step="any" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="0" />
              </label>
              <label>
                Paid so far (₹)
                <input type="number" min="0" step="any" value={form.paid} onChange={(e) => set('paid', e.target.value)} placeholder="0" />
              </label>
            </div>
            {Number(form.price) > 0 && (
              <p className="hint">Pending balance: <strong>{money(Math.max(0, orderTotal({ quantity: form.quantity, price: form.price }) - Number(form.paid || 0)))}</strong></p>
            )}
            {error && <p className="error" role="alert">{error}</p>}
            <div className="actions">
              <button type="submit" className="primary">{editingId ? 'Save changes' : 'Add order'}</button>
              {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
            </div>
          </form>
        </section>

        <section className="panel list-panel">
          <div className="list-head">
            <h2>Orders <span className="count">{visible.length}</span></h2>
          </div>
          <div className="filters">
            <input
              type="search"
              className="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, design or order ID…"
              aria-label="Search orders"
            />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
              <option>All statuses</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)} aria-label="Filter by payment">
              {PAYMENT_FILTERS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          {visible.length === 0 ? (
            <p className="empty">No orders match. Add an order or clear the search and filters.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Order</th><th>Customer</th><th>Design</th><th>Qty</th><th>Date</th>
                    <th>Status</th><th>Price/piece</th><th>Total</th><th>Paid</th><th>Pending</th><th></th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((o) => {
                    const pending = pendingOf(o)
                    return (
                      <tr key={o.id} className={editingId === o.id ? 'editing' : ''}>
                        <td className="id">{o.id}</td>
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
                        <td>{o.quantity}</td>
                        <td>{o.date}</td>
                        <td><span className={`pill status-${o.status.toLowerCase().replace(' ', '-')}`}>{o.status}</span></td>
                        <td>{money(o.price)}</td>
                        <td>{money(orderTotal(o))}</td>
                        <td>{money(o.paid)}</td>
                        <td>
                          <span className={pending > 0 ? 'due' : 'clear'}>{money(pending)}</span>
                          <span className="pay-label">{paymentLabel(o)}</span>
                        </td>
                        <td className="ops">
                          <button type="button" onClick={() => startEdit(o)}>Edit</button>
                          <button type="button" className="danger" onClick={() => remove(o)}>Delete</button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Design photo" onClick={() => setLightbox(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.image} alt={`Design photo for ${lightbox.design}`} />
            <p><strong>{lightbox.id}</strong> · {lightbox.design} — {lightbox.customer}</p>
            <button type="button" onClick={() => setLightbox(null)}>Close</button>
          </div>
        </div>
      )}

      <footer>Records are saved automatically in this browser.</footer>
    </div>
  )
}

export default App
