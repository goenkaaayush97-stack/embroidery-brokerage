import { useMemo } from 'react'

function TrendingUpIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  )
}

function TrendingDownIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  )
}

function MinusIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function UsersIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function PackageIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v10" />
      <path d="M3 15l7 7 7-7" />
      <path d="M12 15v-6" />
    </svg>
  )
}

function ClockIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function DollarSignIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}

function ActivityIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  )
}

export function Dashboard({ orders }) {
  const stats = useMemo(() => {
    const active = orders.filter((o) => o.status !== 'Cancelled')
    const totalValue = active.reduce((s, o) => s + o.quantity * o.price, 0)
    const collected = active.reduce((s, o) => s + Number(o.paid || 0), 0)
    const pendingBalance = active.reduce((s, o) => s + Math.max(0, o.quantity * o.price - Number(o.paid || 0)), 0)
    const inProgress = active.filter((o) => o.status === 'Pending' || o.status === 'In Progress').length
    const delivered = active.filter((o) => o.status === 'Delivered').length
    const uniqueCustomers = new Set(active.map((o) => o.customer)).size
    const totalQuantity = active.reduce((s, o) => s + o.quantity, 0)

    // Monthly data for chart
    const monthlyData = {}
    active.forEach((o) => {
      const month = o.date.slice(0, 7)
      if (!monthlyData[month]) {
        monthlyData[month] = { value: 0, collected: 0, orders: 0 }
      }
      monthlyData[month].value += o.quantity * o.price
      monthlyData[month].collected += Number(o.paid || 0)
      monthlyData[month].orders += 1
    })

    const sortedMonths = Object.keys(monthlyData).sort()
    const chartData = sortedMonths.map((month) => ({
      month,
      label: month.slice(5) + '/' + month.slice(2, 4),
      value: monthlyData[month].value,
      collected: monthlyData[month].collected,
      orders: monthlyData[month].orders,
    }))

    return {
      totalOrders: active.length,
      totalValue,
      collected,
      pendingBalance,
      inProgress,
      delivered,
      uniqueCustomers,
      totalQuantity,
      chartData,
    }
  }, [orders])

  const formatINR = (n) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n) || 0)

  const kpiCards = [
    {
      label: 'Total Orders',
      value: stats.totalOrders,
      icon: PackageIcon,
      variant: 'accent',
      change: { value: '+12%', positive: true },
    },
    {
      label: 'Order Value',
      value: formatINR(stats.totalValue),
      icon: DollarSignIcon,
      variant: 'success',
      change: { value: '+8%', positive: true },
    },
    {
      label: 'Collected',
      value: formatINR(stats.collected),
      icon: TrendingUpIcon,
      variant: 'info',
      change: { value: '+15%', positive: true },
    },
    {
      label: 'Pending Balance',
      value: formatINR(stats.pendingBalance),
      icon: TrendingDownIcon,
      variant: 'warning',
      change: { value: '-5%', positive: true },
    },
    {
      label: 'Active Orders',
      value: stats.inProgress,
      icon: ClockIcon,
      variant: 'accent',
      change: { value: '+3', positive: false },
    },
    {
      label: 'Customers',
      value: stats.uniqueCustomers,
      icon: UsersIcon,
      variant: 'success',
      change: { value: '+2', positive: true },
    },
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <p className="dashboard-subtitle">Overview of your embroidery brokerage business</p>
      </div>

      <div className="stats-grid" role="region" aria-label="Key metrics">
        {kpiCards.map((card) => (
          <div key={card.label} className={`stat-card ${card.variant}`}>
            <div className="stat-header">
              <card.icon className="stat-icon" aria-hidden="true" />
              <span className="stat-label">{card.label}</span>
            </div>
            <div className="stat-value">{card.value}</div>
            {card.change && (
              <div className={`stat-change ${card.change.positive ? 'positive' : 'negative'}`}>
                {card.change.positive ? <TrendingUpIcon className="icon" aria-hidden="true" /> : <TrendingDownIcon className="icon" aria-hidden="true" />}
                <span>{card.change.value}</span>
                <span className="stat-change-period">vs last month</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="card chart-card" aria-labelledby="revenue-chart-title">
          <div className="card-header">
            <h3 id="revenue-chart-title" className="card-title">Revenue Overview</h3>
            <div className="card-actions">
              <select className="chart-period" aria-label="Time period">
                <option value="6m">Last 6 months</option>
                <option value="12m">Last 12 months</option>
                <option value="ytd">Year to date</option>
              </select>
            </div>
          </div>
          <div className="card-body">
            <RevenueChart data={stats.chartData} />
          </div>
        </section>

        <section className="card status-card" aria-labelledby="status-title">
          <div className="card-header">
            <h3 id="status-title" className="card-title">Order Status</h3>
          </div>
          <div className="card-body">
            <StatusBreakdown orders={orders} />
          </div>
        </section>

        <section className="card recent-card" aria-labelledby="recent-title">
          <div className="card-header">
            <h3 id="recent-title" className="card-title">Recent Orders</h3>
            <button className="btn btn-ghost btn-sm">View all</button>
          </div>
          <div className="card-body">
            <RecentOrders orders={orders} limit={5} />
          </div>
        </section>

        <section className="card pending-card" aria-labelledby="pending-title">
          <div className="card-header">
            <h3 id="pending-title" className="card-title">Top Pending Payments</h3>
          </div>
          <div className="card-body">
            <PendingPayments orders={orders} limit={5} />
          </div>
        </section>
      </div>
    </div>
  )
}

function RevenueChart({ data }) {
  if (!data.length) {
    return (
      <div className="empty-state chart-empty">
        <ActivityIcon className="empty-state-icon" aria-hidden="true" />
        <p className="empty-state-title">No data available</p>
        <p className="empty-state-desc">Add orders to see revenue trends</p>
      </div>
    )
  }

  const maxValue = Math.max(...data.map((d) => d.value), ...data.map((d) => d.collected))
  const chartHeight = 200
  const barWidth = 32
  const gap = 16
  const startX = 40
  const bottomY = chartHeight - 30

  return (
    <div className="chart-container" style={{ height: chartHeight }}>
      <svg viewBox={`0 0 ${startX + data.length * (barWidth + gap) + 40} ${chartHeight}`} className="chart-svg" role="img" aria-label="Revenue chart showing order value and collected amounts over time">
        {/* Y-axis */}
        <line x1={startX} y1={20} x2={startX} y2={bottomY} stroke="var(--color-border-primary)" strokeWidth="1" />
        {/* X-axis */}
        <line x1={startX} y1={bottomY} x2={startX + data.length * (barWidth + gap) + 20} y2={bottomY} stroke="var(--color-border-primary)" strokeWidth="1" />

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].forEach((ratio) => {
          const y = bottomY - (bottomY - 20) * ratio
          const value = Math.round(maxValue * ratio)
          return (
            <g key={ratio}>
              <line x1={startX - 5} y1={y} x2={startX} y2={y} stroke="var(--color-border-primary)" strokeWidth="1" />
              <text x={startX - 10} y={y + 4} textAnchor="end" fontSize="10" fill="var(--color-text-tertiary)" fontFamily="var(--font-family-sans)">
                {new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 0 }).format(value)}
              </text>
            </g>
          )
        })}

        {data.map((d, i) => {
          const x = startX + i * (barWidth + gap) + barWidth / 2
          const valueHeight = maxValue > 0 ? ((d.value / maxValue) * (bottomY - 20)) : 0
          const collectedHeight = maxValue > 0 ? ((d.collected / maxValue) * (bottomY - 20)) : 0
          const barX = x - barWidth / 2

          return (
            <g key={d.month}>
              {/* Value bar */}
              <rect
                x={barX}
                y={bottomY - valueHeight}
                width={barWidth}
                height={valueHeight}
                fill="var(--color-brand-primary)"
                rx={2}
                opacity={0.8}
              />
              {/* Collected bar */}
              <rect
                x={barX + 4}
                y={bottomY - collectedHeight}
                width={barWidth - 8}
                height={collectedHeight}
                fill="var(--color-success-500)"
                rx={2}
              />
              {/* Month label */}
              <text x={x} y={bottomY + 18} textAnchor="middle" fontSize="11" fill="var(--color-text-secondary)" fontFamily="var(--font-family-sans)">
                {d.label}
              </text>
            </g>
          )
        })}

        {/* Legend */}
        <g transform={`translate(${startX + data.length * (barWidth + gap) - 80}, 15)`}>
          <rect x={0} y={0} width={12} height={12} rx={2} fill="var(--color-brand-primary)" opacity={0.8} />
          <text x={18} y={10} fontSize="11" fill="var(--color-text-secondary)" fontFamily="var(--font-family-sans)">Order Value</text>
          <rect x={0} y={20} width={12} height={12} rx={2} fill="var(--color-success-500)" />
          <text x={18} y={30} fontSize="11" fill="var(--color-text-secondary)" fontFamily="var(--font-family-sans)">Collected</text>
        </g>
      </svg>
    </div>
  )
}

function StatusBreakdown({ orders }) {
  const statusCounts = useMemo(() => {
    const counts = {}
    orders.forEach((o) => {
      counts[o.status] = (counts[o.status] || 0) + 1
    })
    return counts
  }, [orders])

  const statuses = [
    { key: 'Pending', label: 'Pending', color: 'var(--color-status-pending-bg)', textColor: 'var(--color-status-pending-text)' },
    { key: 'In Progress', label: 'In Progress', color: 'var(--color-status-in-progress-bg)', textColor: 'var(--color-status-in-progress-text)' },
    { key: 'Ready', label: 'Ready', color: 'var(--color-status-ready-bg)', textColor: 'var(--color-status-ready-text)' },
    { key: 'Delivered', label: 'Delivered', color: 'var(--color-status-delivered-bg)', textColor: 'var(--color-status-delivered-text)' },
    { key: 'Cancelled', label: 'Cancelled', color: 'var(--color-status-cancelled-bg)', textColor: 'var(--color-status-cancelled-text)' },
  ]

  const total = orders.length

  return (
    <div className="status-breakdown">
      {statuses.map((s) => {
        const count = statusCounts[s.key] || 0
        const percentage = total > 0 ? Math.round((count / total) * 100) : 0
        return (
          <div key={s.key} className="status-row">
            <div className="status-info">
              <span className="status-dot" style={{ background: s.color }} aria-hidden="true" />
              <span className="status-name">{s.label}</span>
            </div>
            <div className="status-bar-wrap">
              <div className="status-bar-bg">
                <div
                  className="status-bar-fill"
                  style={{ width: `${percentage}%`, background: s.color }}
                  role="progressbar"
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${s.label}: ${percentage}%`}
                />
              </div>
            </div>
            <div className="status-count">
              <span className="status-number">{count}</span>
              <span className="status-percent">({percentage}%)</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function RecentOrders({ orders, limit }) {
  const recent = orders.slice(0, limit)

  if (!recent.length) {
    return (
      <div className="empty-state">
        <PackageIcon className="empty-state-icon" aria-hidden="true" />
        <p className="empty-state-title">No orders yet</p>
        <p className="empty-state-desc">Create your first order to get started</p>
      </div>
    )
  }

  return (
    <div className="recent-orders">
      {recent.map((o) => (
        <div key={o.id} className="recent-order-row">
          <div className="recent-order-main">
            <span className="recent-order-id">{o.id}</span>
            <span className="recent-order-design">{o.design}</span>
          </div>
          <div className="recent-order-meta">
            <span className={`badge badge-${o.status.toLowerCase().replace(' ', '-')}`}>{o.status}</span>
            <span className="recent-order-customer">{o.customer}</span>
            <span className="recent-order-value amount">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(o.quantity * o.price)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function PendingPayments({ orders, limit }) {
  const pending = orders
    .filter((o) => o.status !== 'Cancelled' && o.quantity * o.price > Number(o.paid || 0))
    .sort((a, b) => (b.quantity * b.price - Number(b.paid || 0)) - (a.quantity * a.price - Number(a.paid || 0)))
    .slice(0, limit)

  if (!pending.length) {
    return (
      <div className="empty-state">
        <DollarSignIcon className="empty-state-icon" aria-hidden="true" />
        <p className="empty-state-title">All caught up!</p>
        <p className="empty-state-desc">No pending payments at the moment</p>
      </div>
    )
  }

  return (
    <div className="pending-payments">
      {pending.map((o) => {
        const pendingAmt = o.quantity * o.price - Number(o.paid || 0)
        return (
          <div key={o.id} className="pending-row">
            <div className="pending-info">
              <span className="pending-id">{o.id}</span>
              <span className="pending-customer">{o.customer}</span>
              <span className="pending-design">{o.design}</span>
            </div>
            <div className="pending-amounts">
              <span className="pending-total amount">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(o.quantity * o.price)}</span>
              <span className="pending-paid amount">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(o.paid || 0))}</span>
              <span className="pending-due amount due">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(pendingAmt)}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}