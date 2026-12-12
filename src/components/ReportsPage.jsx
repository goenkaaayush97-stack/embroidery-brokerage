import { useState, useMemo } from 'react'

function DownloadIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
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

function CalendarIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function TrendingUpIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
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
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  )
}

function AlertTriangleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}

function FileTextIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  )
}

const money = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(n) || 0)

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100

const today = () => new Date().toISOString().slice(0, 10)

const monthStart = () => {
  const d = new Date()
  d.setDate(1)
  return d.toISOString().slice(0, 10)
}

const yearStart = () => {
  const d = new Date()
  d.setMonth(0, 1)
  return d.toISOString().slice(0, 10)
}

function renderBarChart(data, { width = 500, height = 200, maxValue = 1, color = 'var(--color-primary)', labelFormatter = (v) => v } = {}) {
  const w = typeof width === 'string' ? 500 : width
  const padding = { top: 20, right: 10, bottom: 40, left: 60 }
  const chartWidth = w - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom
  const barWidth = data.length > 0 ? Math.max(20, chartWidth / data.length * 0.7) : 20
  const gap = data.length > 0 ? (chartWidth - barWidth * data.length) / (data.length + 1) : 0

  const bars = data.map((d, i) => {
    const x = padding.left + gap + i * (barWidth + gap)
    const barHeight = maxValue > 0 ? (d.value / maxValue) * chartHeight : 0
    const y = padding.top + chartHeight - barHeight
    return (
      <g key={i}>
        <rect
          x={x}
          y={y}
          width={barWidth}
          height={barHeight}
          fill={color}
          rx={3}
          ry={3}
        />
        <text
          x={x + barWidth / 2}
          y={y - 4}
          textAnchor="middle"
          fontSize="11"
          fill="var(--color-text-muted)"
        >
          {labelFormatter(d.value)}
        </text>
        <text
          x={x + barWidth / 2}
          y={height - padding.bottom + 16}
          textAnchor="middle"
          fontSize="11"
          fill="var(--color-text-muted)"
        >
          {d.label}
        </text>
      </g>
    )
  })

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Bar chart">
      <rect x={0} y={0} width={width} height={height} fill="transparent" />
      <line
        x1={padding.left}
        y1={padding.top}
        x2={padding.left}
        y2={height - padding.bottom}
        stroke="var(--color-border)"
        strokeWidth={1}
      />
      <line
        x1={padding.left}
        y1={height - padding.bottom}
        x2={width - padding.right}
        y2={height - padding.bottom}
        stroke="var(--color-border)"
        strokeWidth={1}
      />
      {bars}
    </svg>
  )
}

function renderLineChart(data, { width = 600, height = 250, color = 'var(--color-primary)' } = {}) {
  if (!data || data.length === 0) return <div className="chart-empty">No data</div>

  const w = typeof width === 'string' ? 600 : width
  const padding = { top: 20, right: 20, bottom: 40, left: 60 }
  const chartWidth = w - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const values = data.map((d) => d.value)
  const maxValue = Math.max(...values, 1)
  const minValue = Math.min(...values, 0)

  const points = data.map((d, i) => {
    const x = padding.left + (data.length > 1 ? (i / (data.length - 1)) * chartWidth : chartWidth / 2)
    const y = padding.top + chartHeight - ((d.value - minValue) / Math.max(1, maxValue - minValue)) * chartHeight
    return { x, y }
  })

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  const dots = points.map((p, i) => (
    <circle key={i} cx={p.x} cy={p.y} r={4} fill={color} />
  ))

  const yTicks = 5
  const yLabels = Array.from({ length: yTicks + 1 }, (_, i) => {
    const val = minValue + (maxValue - minValue) * (i / yTicks)
    const y = padding.top + chartHeight - (i / yTicks) * chartHeight
    return (
      <g key={i}>
        <line
          x1={padding.left}
          y1={y}
          x2={width - padding.right}
          y2={y}
          stroke="var(--color-border)"
          strokeWidth={0.5}
          strokeDasharray="2,2"
        />
        <text
          x={padding.left - 8}
          y={y + 4}
          textAnchor="end"
          fontSize="10"
          fill="var(--color-text-muted)"
        >
          {money(val)}
        </text>
      </g>
    )
  })

  const xLabels = points.map((p, i) => (
    <text
      key={i}
      x={p.x}
      y={height - padding.bottom + 18}
      textAnchor="middle"
      fontSize="10"
      fill="var(--color-text-muted)"
    >
      {data[i].label}
    </text>
  ))

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Line chart">
      <rect x={0} y={0} width={width} height={height} fill="transparent" />
      <g>{yLabels}</g>
      <path d={pathData} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      <g>{dots}</g>
      <g>{xLabels}</g>
    </svg>
  )
}

function renderPieChart(data, { width = 200, height = 200, colors = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-error)'] } = {}) {
  if (!data || data.length === 0) return <div className="chart-empty">No data</div>

  const total = data.reduce((sum, d) => sum + (Number(d.value) || 0), 0)
  if (total === 0) return <div className="chart-empty">No data</div>

  const w = typeof width === 'string' ? 200 : width
  const cx = w / 2
  const cy = height / 2
  const r = Math.min(cx, cy) - 20
  let startAngle = -Math.PI / 2

  const slices = data.map((d, i) => {
    const value = Number(d.value) || 0
    const sliceAngle = total > 0 ? (value / total) * 2 * Math.PI : 0
    const endAngle = startAngle + sliceAngle

    const x1 = cx + r * Math.cos(startAngle)
    const y1 = cy + r * Math.sin(startAngle)
    const x2 = cx + r * Math.cos(endAngle)
    const y2 = cy + r * Math.sin(endAngle)

    const largeArc = sliceAngle > Math.PI ? 1 : 0

    const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`

    const labelAngle = startAngle + sliceAngle / 2
    const labelR = r * 0.7
    const lx = cx + labelR * Math.cos(labelAngle)
    const ly = cy + labelR * Math.sin(labelAngle)

    startAngle = endAngle

    return (
      <g key={i}>
        <path d={path} fill={colors[i % colors.length]} />
        {value > 0 && (
          <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill="white" fontWeight="600">
            {Math.round((value / total) * 100)}%
          </text>
        )}
      </g>
    )
  })

  return (
    <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`} role="img" aria-label="Pie chart">
      <g>{slices}</g>
    </svg>
  )
}

export function ReportsPage({ orders, customers, dateRange, onDateRangeChange }) {
  const [exportFormat, setExportFormat] = useState('csv')

  const safeDateRange = dateRange || { start: '2026-01-01', end: new Date().toISOString().slice(0, 10) }

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => o.date >= safeDateRange.start && o.date <= safeDateRange.end)
  }, [orders, safeDateRange])

  const kpis = useMemo(() => {
    const totalOrders = filteredOrders.length
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + Number(o.quantity) * Number(o.price), 0)
    const totalPaid = filteredOrders.reduce((sum, o) => sum + Number(o.paid || 0), 0)
    const totalPending = Math.max(0, totalRevenue - totalPaid)
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
    const uniqueCustomers = new Set(filteredOrders.map((o) => o.customer)).size
    const paidOrders = filteredOrders.filter((o) => Number(o.paid) >= Number(o.quantity) * Number(o.price)).length
    const conversionRate = totalOrders > 0 ? (paidOrders / totalOrders) * 100 : 0

    return {
      totalOrders,
      totalRevenue,
      totalPaid,
      totalPending,
      avgOrderValue,
      uniqueCustomers,
      conversionRate,
    }
  }, [filteredOrders])

  const revenueByMonth = useMemo(() => {
    const map = {}
    filteredOrders.forEach((o) => {
      const month = o.date.slice(0, 7)
      if (!map[month]) map[month] = { revenue: 0, orders: 0 }
      map[month].revenue += Number(o.quantity) * Number(o.price)
      map[month].orders += 1
    })
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-12)
      .map(([month, data]) => ({
        label: new Date(month + '-01').toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
        value: data.revenue,
        orders: data.orders,
      }))
  }, [filteredOrders])

  const statusBreakdown = useMemo(() => {
    const statuses = ['Pending', 'In Progress', 'Ready', 'Delivered', 'Cancelled']
    return statuses.map((status) => ({
      label: status,
      value: filteredOrders.filter((o) => o.status === status).length,
    })).filter((d) => d.value > 0)
  }, [filteredOrders])

  const paymentBreakdown = useMemo(() => {
    const paid = filteredOrders.filter((o) => Number(o.paid) >= Number(o.quantity) * Number(o.price)).length
    const partial = filteredOrders.filter((o) => Number(o.paid) > 0 && Number(o.paid) < Number(o.quantity) * Number(o.price)).length
    const unpaid = filteredOrders.filter((o) => Number(o.paid) === 0).length
    return [
      { label: 'Paid', value: paid },
      { label: 'Partially Paid', value: partial },
      { label: 'Unpaid', value: unpaid },
    ].filter((d) => d.value > 0)
  }, [filteredOrders])

  const topCustomers = useMemo(() => {
    const map = {}
    filteredOrders.forEach((o) => {
      if (!map[o.customer]) map[o.customer] = { revenue: 0, orders: 0 }
      map[o.customer].revenue += Number(o.quantity) * Number(o.price)
      map[o.customer].orders += 1
    })
    return Object.entries(map)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10)
  }, [filteredOrders])

  const recentOrders = useMemo(() => {
    return filteredOrders
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10)
  }, [filteredOrders])

  function exportReport() {
    if (exportFormat === 'csv') {
      const headers = ['Order ID', 'Customer', 'Design', 'Quantity', 'Date', 'Status', 'Price/Piece', 'Total', 'Paid', 'Pending']
      const rows = filteredOrders.map((o) => [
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
      a.download = `embroidery-report-${dateRange.start}-to-${dateRange.end}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } else if (exportFormat === 'summary') {
      const summary = `EMBROIDERY BROKERAGE - REPORT SUMMARY
Period: ${dateRange.start} to ${dateRange.end}
Generated: ${today()}

=== KEY METRICS ===
Total Orders: ${kpis.totalOrders}
Total Revenue: ${money(kpis.totalRevenue)}
Total Paid: ${money(kpis.totalPaid)}
Total Pending: ${money(kpis.totalPending)}
Average Order Value: ${money(kpis.avgOrderValue)}
Unique Customers: ${kpis.uniqueCustomers}
Payment Conversion: ${kpis.conversionRate.toFixed(1)}%

=== STATUS BREAKDOWN ===
${statusBreakdown.map((s) => `${s.label}: ${s.value}`).join('\n')}

=== PAYMENT BREAKDOWN ===
${paymentBreakdown.map((p) => `${p.label}: ${p.value}`).join('\n')}

=== TOP CUSTOMERS ===
${topCustomers.map((c, i) => `${i + 1}. ${c.name} - ${money(c.revenue)} (${c.orders} orders)`).join('\n')}

=== RECENT ORDERS ===
${recentOrders.map((o) => `${o.id} | ${o.customer} | ${o.date} | ${money(Number(o.quantity) * Number(o.price))} | ${o.status}`).join('\n')}
`
      const blob = new Blob([summary], { type: 'text/plain;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `embroidery-report-summary-${dateRange.start}-to-${dateRange.end}.txt`
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="reports-page">
      <div className="page-header">
        <div>
          <h2>Reports & Analytics</h2>
          <p className="page-subtitle">Financial overview and business insights</p>
        </div>
        <div className="header-actions">
          <div className="filter-group date-range">
            <label htmlFor="report-start">From</label>
            <input
              id="report-start"
              type="date"
              value={dateRange.start}
              onChange={(e) => onDateRangeChange({ ...dateRange, start: e.target.value })}
            />
          </div>
          <div className="filter-group date-range">
            <label htmlFor="report-end">To</label>
            <input
              id="report-end"
              type="date"
              value={dateRange.end}
              onChange={(e) => onDateRangeChange({ ...dateRange, end: e.target.value })}
            />
          </div>
          <div className="filter-group">
            <label htmlFor="export-format">Format</label>
            <select id="export-format" value={exportFormat} onChange={(e) => setExportFormat(e.target.value)}>
              <option value="csv">CSV (Orders)</option>
              <option value="summary">Text Summary</option>
            </select>
          </div>
          <button className="btn btn-primary" onClick={exportReport}>
            <DownloadIcon className="icon" aria-hidden="true" />
            Export Report
          </button>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card card">
          <div className="kpi-icon primary"><TrendingUpIcon className="icon" aria-hidden="true" /></div>
          <div className="kpi-content">
            <p className="kpi-label">Total Orders</p>
            <p className="kpi-value">{kpis.totalOrders}</p>
          </div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-icon success"><DollarSignIcon className="icon" aria-hidden="true" /></div>
          <div className="kpi-content">
            <p className="kpi-label">Total Revenue</p>
            <p className="kpi-value">{money(kpis.totalRevenue)}</p>
          </div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-icon info"><DollarSignIcon className="icon" aria-hidden="true" /></div>
          <div className="kpi-content">
            <p className="kpi-label">Amount Paid</p>
            <p className="kpi-value">{money(kpis.totalPaid)}</p>
          </div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-icon warning"><AlertTriangleIcon className="icon" aria-hidden="true" /></div>
          <div className="kpi-content">
            <p className="kpi-label">Pending Payments</p>
            <p className="kpi-value">{money(kpis.totalPending)}</p>
          </div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-icon secondary"><UsersIcon className="icon" aria-hidden="true" /></div>
          <div className="kpi-content">
            <p className="kpi-label">Unique Customers</p>
            <p className="kpi-value">{kpis.uniqueCustomers}</p>
          </div>
        </div>
        <div className="kpi-card card">
          <div className="kpi-icon accent"><PackageIcon className="icon" aria-hidden="true" /></div>
          <div className="kpi-content">
            <p className="kpi-label">Avg Order Value</p>
            <p className="kpi-value">{money(kpis.avgOrderValue)}</p>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card card">
          <div className="chart-header">
            <h3 className="card-title">Monthly Revenue Trend</h3>
            <span className="chart-subtitle">{revenueByMonth.length} months</span>
          </div>
          <div className="chart-body">
            {revenueByMonth.length > 0 ? (
              renderLineChart(revenueByMonth, { width: 600, height: 280 })
            ) : (
              <div className="chart-empty">No data for selected period</div>
            )}
          </div>
        </div>

        <div className="chart-card card">
          <div className="chart-header">
            <h3 className="card-title">Order Status Breakdown</h3>
          </div>
          <div className="chart-body pie-chart">
            {statusBreakdown.length > 0 ? (
              <>
                <div className="pie-wrapper">
                  {renderPieChart(statusBreakdown, { width: 220, height: 220 })}
                </div>
                <ul className="pie-legend">
                  {statusBreakdown.map((s) => (
                    <li key={s.label}>
                      <span className={`legend-dot badge badge-${s.label.toLowerCase().replace(' ', '-')}`} />
                      <span>{s.label} <strong>({s.value})</strong></span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="chart-empty">No orders in period</div>
            )}
          </div>
        </div>

        <div className="chart-card card">
          <div className="chart-header">
            <h3 className="card-title">Payment Status Breakdown</h3>
          </div>
          <div className="chart-body pie-chart">
            {paymentBreakdown.length > 0 ? (
              <>
                <div className="pie-wrapper">
                  {renderPieChart(paymentBreakdown, { width: 220, height: 220, colors: ['var(--color-success)', 'var(--color-warning)', 'var(--color-error)'] })}
                </div>
                <ul className="pie-legend">
                  {paymentBreakdown.map((p) => (
                    <li key={p.label}>
                      <span className={`legend-dot badge badge-${p.label.toLowerCase().replace(' ', '-')}`} />
                      <span>{p.label} <strong>({p.value})</strong></span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="chart-empty">No orders in period</div>
            )}
          </div>
        </div>

        <div className="chart-card card">
          <div className="chart-header">
            <h3 className="card-title">Monthly Order Volume</h3>
          </div>
          <div className="chart-body">
            {revenueByMonth.length > 0 ? (
              renderBarChart(revenueByMonth, {
                width: 500,
                height: 280,
                maxValue: Math.max(...revenueByMonth.map((d) => d.orders), 1),
                color: 'var(--color-secondary)',
                labelFormatter: (v) => v,
              })
            ) : (
              <div className="chart-empty">No data for selected period</div>
            )}
          </div>
        </div>
      </div>

      <div className="tables-grid">
        <div className="table-card card">
          <div className="card-header">
            <h3 className="card-title">Top Customers by Revenue</h3>
          </div>
          <div className="card-body table-responsive">
            {topCustomers.length > 0 ? (
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">Customer</th>
                    <th scope="col" className="numeric">Orders</th>
                    <th scope="col" className="numeric">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {topCustomers.map((c, i) => (
                    <tr key={c.name}>
                      <td>#{i + 1}</td>
                      <td>{c.name}</td>
                      <td className="numeric"><span className="badge badge-info">{c.orders}</span></td>
                      <td className="numeric amount">{money(c.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">No customers in period</div>
            )}
          </div>
        </div>

        <div className="table-card card">
          <div className="card-header">
            <h3 className="card-title">Recent Orders</h3>
          </div>
          <div className="card-body table-responsive">
            {recentOrders.length > 0 ? (
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Order ID</th>
                    <th scope="col">Customer</th>
                    <th scope="col">Date</th>
                    <th scope="col" className="numeric">Amount</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((o) => (
                    <tr key={o.id}>
                      <td><code>{o.id}</code></td>
                      <td>{o.customer}</td>
                      <td>{o.date}</td>
                      <td className="numeric amount">{money(Number(o.quantity) * Number(o.price))}</td>
                      <td><span className={`badge badge-${o.status.toLowerCase().replace(' ', '-')}`}>{o.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">No recent orders</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}