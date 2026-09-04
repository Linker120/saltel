import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, CheckCircle, Cpu, Database, Download, FileText, Wrench, Zap } from 'lucide-react'
import { useRef, useState } from 'react'
import Papa from 'papaparse'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import * as alertApi from '../api/alertApi'
import * as equipmentApi from '../api/equipmentApi'
import * as incidentApi from '../api/incidentApi'
import * as maintenanceApi from '../api/maintenanceApi'
import * as iotApi from '../api/iotDeviceApi'

const COLORS = ['#0E5E5E', '#1FB6AE', '#D9A441', '#8C99AC', '#B0D9FF', '#ef4444']

const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #e8edf2',
  borderRadius: '8px',
  boxShadow: '0 4px 12px 0 rgb(0 0 0 / 0.08)',
  fontSize: '12px',
  padding: '8px 12px',
}

const REPORT_TYPES = [
  { value: 'equipment',   label: 'Equipment' },
  { value: 'alerts',      label: 'Alerts' },
  { value: 'incidents',   label: 'Incidents' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'iot',         label: 'IoT Devices' },
]

function KpiCard({ icon: Icon, label, value, iconBg, iconColor }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
        <Icon size={18} strokeWidth={1.8} className={iconColor} />
      </div>
      <div>
        <div className="text-[26px] font-bold text-slate-800 leading-none tabular-nums">{value ?? '—'}</div>
        <div className="text-[11px] text-slate-400 mt-1 font-medium">{label}</div>
      </div>
    </div>
  )
}

function ChartCard({ title, children, empty }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
      <h3 className="text-[12.5px] font-semibold text-slate-700 mb-4 leading-none">{title}</h3>
      {empty
        ? <div className="flex items-center justify-center h-[220px]"><p className="text-[12px] text-slate-300">No data available</p></div>
        : children
      }
    </div>
  )
}

// ── helpers ──────────────────────────────────────────────────────────────────

function getReportData(type, { equipment, alerts, incidents, maintenance, iotDevices }) {
  switch (type) {
    case 'equipment':
      return {
        columns: ['ID', 'Name', 'Status', 'Category', 'Location', 'Serial Number'],
        rows: equipment.map(e => [e.id, e.name, e.status, e.categoryName ?? '', e.locationName ?? '', e.serialNumber ?? '']),
      }
    case 'alerts':
      return {
        columns: ['ID', 'Message', 'Severity', 'Status', 'Equipment', 'Created At'],
        rows: alerts.map(a => [a.id, a.message, a.severity, a.status, a.equipmentName ?? '', a.createdAt ?? '']),
      }
    case 'incidents':
      return {
        columns: ['ID', 'Title', 'Severity', 'Status', 'Equipment', 'Reported At'],
        rows: incidents.map(i => [i.id, i.title, i.severity, i.status, i.equipmentName ?? '', i.reportedAt ?? '']),
      }
    case 'maintenance':
      return {
        columns: ['ID', 'Title', 'Status', 'Type', 'Equipment', 'Scheduled Date'],
        rows: maintenance.map(m => [m.id, m.title, m.status, m.type ?? '', m.equipmentName ?? '', m.scheduledDate ?? '']),
      }
    case 'iot':
      return {
        columns: ['ID', 'Name', 'Status', 'Type', 'Equipment', 'Last Seen'],
        rows: iotDevices.map(d => [d.id, d.name, d.status, d.type ?? '', d.equipmentName ?? '', d.lastSeen ?? '']),
      }
    default:
      return { columns: [], rows: [] }
  }
}

function exportCSV(type, data) {
  const { columns, rows } = data
  const csv = Papa.unparse({ fields: columns, data: rows })
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `seims-${type}-report-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

function exportPDF(type, data, kpis) {
  const { columns, rows } = data
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' })
  const label = REPORT_TYPES.find(r => r.value === type)?.label ?? type
  const now = new Date().toLocaleString()

  // Header bar
  doc.setFillColor(14, 94, 94)
  doc.rect(0, 0, doc.internal.pageSize.width, 50, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.text(`SEIMS — ${label} Report`, 30, 32)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.text(`Generated: ${now}`, doc.internal.pageSize.width - 30, 32, { align: 'right' })

  // KPI summary row
  let y = 70
  doc.setTextColor(60, 60, 60)
  doc.setFontSize(9)
  kpis.forEach((k, i) => {
    const x = 30 + i * 130
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.setTextColor(14, 94, 94)
    doc.text(String(k.value ?? '—'), x, y)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(120, 120, 120)
    doc.text(k.label, x, y + 13)
  })

  // Table
  autoTable(doc, {
    startY: y + 35,
    head: [columns],
    body: rows,
    styles: { fontSize: 8, cellPadding: 5 },
    headStyles: { fillColor: [14, 94, 94], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 250, 250] },
    margin: { left: 30, right: 30 },
  })

  doc.save(`seims-${type}-report-${new Date().toISOString().slice(0, 10)}.pdf`)
}

// ── main component ────────────────────────────────────────────────────────────

export default function Reports() {
  const [reportType, setReportType] = useState('equipment')
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const { data: equipment   = [] } = useQuery({ queryKey: ['equipment'],   queryFn: () => equipmentApi.getAll().then(r => r.data) })
  const { data: alerts      = [] } = useQuery({ queryKey: ['alerts'],      queryFn: () => alertApi.getAll().then(r => r.data) })
  const { data: incidents   = [] } = useQuery({ queryKey: ['incidents'],   queryFn: () => incidentApi.getAll().then(r => r.data) })
  const { data: maintenance = [] } = useQuery({ queryKey: ['maintenance'], queryFn: () => maintenanceApi.getAll().then(r => r.data) })
  const { data: iotDevices  = [] } = useQuery({ queryKey: ['iot-devices'], queryFn: () => iotApi.getAll().then(r => r.data) })

  const allData = { equipment, alerts, incidents, maintenance, iotDevices }

  const equipByStatus  = Object.entries(equipment.reduce((acc, e)  => { acc[e.status]   = (acc[e.status]   || 0) + 1; return acc }, {})).map(([name, value]) => ({ name: name.replace(/_/g, ' '), value }))
  const maintByStatus  = Object.entries(maintenance.reduce((acc, m) => { acc[m.status]   = (acc[m.status]   || 0) + 1; return acc }, {})).map(([name, value]) => ({ name: name.replace(/_/g, ' '), value }))
  const incBySeverity  = Object.entries(incidents.reduce((acc, i)  => { acc[i.severity] = (acc[i.severity] || 0) + 1; return acc }, {})).map(([name, value]) => ({ name, value }))
  const alertBySeverity = Object.entries(alerts.reduce((acc, a)   => { acc[a.severity] = (acc[a.severity] || 0) + 1; return acc }, {})).map(([name, value]) => ({ name, value }))

  const activeAlerts   = alerts.filter(a => a.status === 'ACTIVE').length
  const openIncidents  = incidents.filter(i => i.status === 'OPEN' || i.status === 'IN_PROGRESS').length
  const onlineDevices  = iotDevices.filter(d => d.status === 'ONLINE').length
  const scheduledMaint = maintenance.filter(m => m.status === 'SCHEDULED').length

  const kpis = [
    { label: 'Total Equipment',  value: equipment.length },
    { label: 'IoT Devices',      value: iotDevices.length },
    { label: 'Devices Online',   value: onlineDevices },
    { label: 'Scheduled Maint.', value: scheduledMaint },
    { label: 'Open Incidents',   value: openIncidents },
    { label: 'Active Alerts',    value: activeAlerts },
  ]

  const reportData = getReportData(reportType, allData)
  const selectedLabel = REPORT_TYPES.find(r => r.value === reportType)?.label

  function handleExport(format) {
    setDropdownOpen(false)
    if (format === 'csv') exportCSV(reportType, reportData)
    else exportPDF(reportType, reportData, kpis)
  }

  return (
    <div className="page-content">

      {/* Page header with export controls */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-[17px] font-bold text-slate-800">Reports</h1>
          <p className="text-[12px] text-slate-400 mt-0.5">Overview of system data. Select a report type and export.</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Report type selector */}
          <select
            value={reportType}
            onChange={e => setReportType(e.target.value)}
            className="text-[13px] border border-slate-200 rounded-lg px-4 py-[10px] bg-white text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#0E5E5E]/30 cursor-pointer"
          >
            {REPORT_TYPES.map(r => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>

          {/* Export dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(o => !o)}
              className="flex items-center gap-2 px-5 py-[10px] bg-[#0E5E5E] text-white text-[13px] font-semibold rounded-xl shadow-sm hover:bg-[#094848] hover:shadow-md transition-all"
            >
              <Download size={14} />
              Export {selectedLabel}
            </button>
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 top-full mt-1 z-20 bg-white border border-slate-100 rounded-xl shadow-lg overflow-hidden w-44">
                  <button
                    onClick={() => handleExport('csv')}
                    className="w-full flex items-center gap-2.5 px-4 py-3 text-[12px] text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <FileText size={14} className="text-emerald-600" />
                    Download CSV
                  </button>
                  <button
                    onClick={() => handleExport('pdf')}
                    className="w-full flex items-center gap-2.5 px-4 py-3 text-[12px] text-slate-700 hover:bg-slate-50 transition-colors border-t border-slate-50"
                  >
                    <FileText size={14} className="text-red-500" />
                    Download PDF
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <KpiCard icon={Database}      label="Total Equipment"  value={equipment.length}  iconBg="bg-[#0E5E5E]/[0.08]" iconColor="text-[#0E5E5E]"   />
        <KpiCard icon={Cpu}           label="IoT Devices"      value={iotDevices.length} iconBg="bg-blue-50"          iconColor="text-blue-600"     />
        <KpiCard icon={CheckCircle}   label="Devices Online"   value={onlineDevices}     iconBg="bg-emerald-50"       iconColor="text-emerald-600"  />
        <KpiCard icon={Wrench}        label="Scheduled Maint." value={scheduledMaint}    iconBg="bg-amber-50"         iconColor="text-amber-600"    />
        <KpiCard icon={Zap}           label="Open Incidents"   value={openIncidents}     iconBg="bg-orange-50"        iconColor="text-orange-600"   />
        <KpiCard icon={AlertTriangle} label="Active Alerts"    value={activeAlerts}      iconBg="bg-red-50"           iconColor="text-red-500"      />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Equipment by Status" empty={!equipByStatus.length}>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={equipByStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={32} paddingAngle={2}>
                {equipByStatus.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: '11px', color: '#8C99AC' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Maintenance by Status" empty={!maintByStatus.length}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={maintByStatus} margin={{ top: 5, right: 5, left: -28, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#8C99AC' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#8C99AC' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="value" fill="#0E5E5E" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Incidents by Severity" empty={!incBySeverity.length}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={incBySeverity} margin={{ top: 5, right: 5, left: -28, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#8C99AC' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#8C99AC' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {incBySeverity.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Alerts by Severity" empty={!alertBySeverity.length}>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={alertBySeverity} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={32} paddingAngle={2}>
                {alertBySeverity.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: '11px', color: '#8C99AC' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Data preview table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-50 flex items-center justify-between">
          <h3 className="text-[12.5px] font-semibold text-slate-700">{selectedLabel} Data Preview</h3>
          <span className="text-[11px] text-slate-400">{reportData.rows.length} records</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[11.5px]">
            <thead>
              <tr className="bg-slate-50">
                {reportData.columns.map(col => (
                  <th key={col} className="text-left px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reportData.rows.length === 0 ? (
                <tr>
                  <td colSpan={reportData.columns.length} className="text-center py-10 text-slate-300 text-[12px]">No data available</td>
                </tr>
              ) : (
                reportData.rows.slice(0, 10).map((row, i) => (
                  <tr key={i} className="border-t border-slate-50 hover:bg-slate-50/50 transition-colors">
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-3 text-slate-600 whitespace-nowrap">{cell ?? '—'}</td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {reportData.rows.length > 10 && (
            <div className="px-4 py-3 border-t border-slate-50 text-[11px] text-slate-400 text-center">
              Showing 10 of {reportData.rows.length} records — export to see all
            </div>
          )}
        </div>
      </div>

    </div>
  )
}
