import { useEffect, useMemo, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { Dashboard } from './components/Dashboard'
import { OrdersPage } from './components/OrdersPage'
import { CustomersPage } from './components/CustomersPage'
import { ReportsPage } from './components/ReportsPage'
import { SettingsPage } from './components/SettingsPage'

const STORAGE_KEY = 'embroidery-brokerage-orders-v1'
const CUSTOMERS_KEY = 'embroidery-brokerage-customers-v1'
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

const CUSTOMER_SEED = [
  { id: 'CUST-001', name: 'Priya Sharma', phone: '+91 98765 43210', email: 'priya.sharma@email.com', address: '123 MG Road, Bangalore', notes: 'Prefers floral designs, regular customer' },
  { id: 'CUST-002', name: 'Sunita Traders', phone: '+91 98234 56789', email: 'sunita.traders@email.com', address: '456 Commercial Street, Mumbai', notes: 'Bulk orders, logo patches specialist' },
  { id: 'CUST-003', name: 'Aarav Fashion', phone: '+91 91234 56780', email: 'aarav.fashion@email.com', address: '789 Fashion Hub, Delhi', notes: 'High-value wedding orders' },
  { id: 'CUST-004', name: 'Meena Boutique', phone: '+91 99887 76655', email: 'meena.boutique@email.com', address: '321 Saree Lane, Chennai', notes: 'Blouse motifs, small quantities' },
  { id: 'CUST-005', name: 'Kavya Studio', phone: '+91 97654 32109', email: 'kavya.studio@email.com', address: '555 Kids Wear Ave, Pune', notes: 'Children\'s frock embroidery' },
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

function loadCustomers() {
  try {
    const raw = localStorage.getItem(CUSTOMERS_KEY)
    if (raw === null) return CUSTOMER_SEED
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : CUSTOMER_SEED
  } catch {
    return CUSTOMER_SEED
  }
}

function nextOrderId(orders) {
  const nums = orders
    .map((o) => parseInt(String(o.id).replace(/\D/g, ''), 10))
    .filter((n) => !Number.isNaN(n))
  return `EB-${(nums.length ? Math.max(...nums) : 1000) + 1}`
}

function nextCustomerId(customers) {
  const nums = customers
    .map((c) => parseInt(String(c.id).replace(/\D/g, ''), 10))
    .filter((n) => !Number.isNaN(n))
  return `CUST-${String((nums.length ? Math.max(...nums) : 0) + 1).padStart(3, '0')}`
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

function AppContent() {
  const [orders, setOrders] = useState(loadOrders)
  const [customers, setCustomers] = useState(loadCustomers)
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [theme, setTheme] = useState('system')
  const [dateRange, setDateRange] = useState({ start: '2026-01-01', end: today() })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
    } catch {
      // storage unavailable or full
    }
  }, [orders])

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers))
    } catch {
      // storage unavailable or full
    }
  }, [customers])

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

  const handleAddOrder = (orderData) => {
    const data = {
      ...orderData,
      id: nextOrderId(orders),
    }
    setOrders((list) => [data, ...list])
  }

  const handleUpdateOrder = (id, orderData) => {
    setOrders((list) => list.map((o) => (o.id === id ? { ...o, ...orderData } : o)))
  }

  const handleDeleteOrder = (id) => {
    setOrders((list) => list.filter((o) => o.id !== id))
  }

  const handleAddCustomer = (customerData) => {
    const data = {
      ...customerData,
      id: nextCustomerId(customers),
    }
    setCustomers((list) => [data, ...list])
  }

  const handleUpdateCustomer = (id, customerData) => {
    setCustomers((list) => list.map((c) => (c.id === id ? { ...c, ...customerData } : c)))
  }

  const handleDeleteCustomer = (id) => {
    setCustomers((list) => list.filter((c) => c.id !== id))
  }

  const pages = {
    dashboard: () => (
      <Dashboard
        orders={orders}
        customers={customers}
        stats={stats}
        money={money}
        orderTotal={orderTotal}
        pendingOf={pendingOf}
      />
    ),
    orders: () => (
      <OrdersPage
        orders={orders}
        onOrdersChange={setOrders}
        customers={customers}
        stats={stats}
        money={money}
        orderTotal={orderTotal}
        pendingOf={pendingOf}
        paymentLabel={paymentLabel}
        onAddOrder={handleAddOrder}
        onUpdateOrder={handleUpdateOrder}
        onDeleteOrder={handleDeleteOrder}
        nextOrderId={() => nextOrderId(orders)}
      />
    ),
    customers: () => (
      <CustomersPage
        customers={customers}
        orders={orders}
        money={money}
        orderTotal={orderTotal}
        pendingOf={pendingOf}
        onAddCustomer={handleAddCustomer}
        onUpdateCustomer={handleUpdateCustomer}
        onDeleteCustomer={handleDeleteCustomer}
        nextCustomerId={() => nextCustomerId(customers)}
      />
    ),
    reports: () => (
      <ReportsPage
        orders={orders}
        customers={customers}
        money={money}
        orderTotal={orderTotal}
        pendingOf={pendingOf}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />
    ),
    settings: () => (
      <SettingsPage
        theme={theme}
        setTheme={setTheme}
        orders={orders}
        customers={customers}
        onOrdersChange={setOrders}
        onCustomersChange={setCustomers}
      />
    ),
  }

  return (
    <div className="app">
      <Sidebar
        activePage={currentPage}
        onNavigate={setCurrentPage}
        isOpen={true}
        onClose={() => {}}
      />
      <div className="main-wrapper">
        <Header
          pageTitle={currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}
          onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          sidebarCollapsed={sidebarCollapsed}
          theme={theme}
          onThemeChange={setTheme}
        />
        <main className="main-content">
          {pages[currentPage]?.()}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}