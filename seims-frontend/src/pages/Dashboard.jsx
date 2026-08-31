import { useQueries } from '@tanstack/react-query'
import { Activity, AlertTriangle, Cpu, Database, Users, Wrench } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import * as alertApi from '../api/alertApi'
import * as equipmentApi from '../api/equipmentApi'
import * as incidentApi from '../api/incidentApi'
import * as iotDeviceApi from '../api/iotDeviceApi'
import * as maintenanceApi from '../api/maintenanceApi'
import * as technicianApi from '../api/technicianApi'
import StatCard from '../components/dashboard/StatCard'

const COLORS = ['#0E5E5E', '#1FB6AE', '#D9A441', '#8C99AC', '#B0D9FF', '#EF4444']

function countBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = item[key] || 'Unknown'
    acc[k] = (acc[k] || 0) + 1
    return acc
  }, {})
}
function toChartData(obj) {
  return Object.entries(obj).map(([name, value]) => ({ name, value }))
}

const tooltipStyle = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E2E8F0',
  borderRadius: 8,
  boxShadow: '0 4px 16px rgba(15,23,42,0.10)',
  fontSize: 12,
  padding: '8px 12px',
  color: '#374151',
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div style={{
      background: '#FFFFFF',
      borderRadius: 10,
      border: '1px solid #E2E8F0',
      boxShadow: '0 1px 3px 0 rgba(15,23,42,0.05)',
      padding: '14px 16px 12px',
    }}>
      <div style={{ marginBottom: 10 }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: '#374151', lineHeight: 1.3, margin: 0 }}>
          {title}
        </h3>
        {subtitle && (
          <p style={{ fontSize: 11, color: '#94A3B8', marginTop: 2, lineHeight: 1.4 }}>
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  )
}

export default function Dashboard() {
  const results = useQueries({
    queries: [
      { queryKey: ['equipment'],   queryFn: () => equipmentApi.getAll().then(r => r.data)   },
      { queryKey: ['alerts'],      queryFn: () => alertApi.getAll().then(r => r.data)       },
      { queryKey: ['maintenance'], queryFn: () => maintenanceApi.getAll().then(r => r.data) },
      { queryKey: ['incidents'],   queryFn: () => incidentApi.getAll().then(r => r.data)    },
      { queryKey: ['iot-devices'], queryFn: () => iotDeviceApi.getAll().then(r => r.data)   },
      { queryKey: ['technicians'], queryFn: () => technicianApi.getAll().then(r => r.data)  },
    ]
  })

  const [eqRes, alRes, mxRes, incRes, iotRes] = results
  const equipment   = eqRes.data  || []
  const alerts      = alRes.data  || []
  const maintenance = mxRes.data  || []
  const incidents   = incRes.data || []
  const iotDevices  = iotRes.data || []

  const activeEquipment    = equipment.filter(e => e.status === 'ACTIVE').length
  const activeAlerts       = alerts.filter(a => a.status === 'ACTIVE').length
  const pendingMaintenance = maintenance.filter(m => ['SCHEDULED', 'IN_PROGRESS'].includes(m.status)).length
  const openIncidents      = incidents.filter(i => ['OPEN', 'IN_PROGRESS'].includes(i.status)).length

  const eqStatusData    = toChartData(countBy(equipment,   'status'))
  const eqCategoryData  = toChartData(countBy(equipment,   'categoryName'))
  const maintenanceData = toChartData(countBy(maintenance, 'status'))
  const alertData       = toChartData(countBy(alerts,      'severity'))
  const incidentData    = toChartData(countBy(incidents,   'status'))
  const iotStatusData   = toChartData(countBy(iotDevices,  'status'))

  return (
    <div className="page-content">

      {/* ── Page header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1C2B3A', lineHeight: 1.25, letterSpacing: '-0.01em', margin: 0 }}>
            Operations Overview
          </h2>
          <p style={{ fontSize: 13, color: '#64748B', marginTop: 5, lineHeight: 1.5 }}>
            Monitor equipment health, IoT devices, maintenance schedules and operational incidents.
          </p>
        </div>
        <div className="hidden sm:flex" style={{
          alignItems: 'center', gap: 6,
          background: '#F0FDF4', border: '1px solid #BBF7D0',
          borderRadius: 8, padding: '6px 12px', flexShrink: 0,
        }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22C55E', display: 'inline-block', animation: 'pulse-dot 2s ease-in-out infinite' }} />
          <span style={{ fontSize: 11.5, fontWeight: 600, color: '#16A34A', letterSpacing: '0.02em' }}>Live</span>
        </div>
      </div>

      {/* ── KPI grid ── */}
      <div className="kpi-grid">
        <StatCard title="Total Equipment"     value={equipment.length}   icon={Database}      color="teal"   loading={eqRes.isLoading}  />
        <StatCard title="Active Equipment"    value={activeEquipment}    icon={Activity}      color="green"  loading={eqRes.isLoading}  />
        <StatCard title="IoT Devices"         value={iotDevices.length}  icon={Cpu}           color="blue"   loading={iotRes.isLoading} />
        <StatCard title="Active Alerts"       value={activeAlerts}       icon={AlertTriangle} color="red"    loading={alRes.isLoading}  />
        <StatCard title="Pending Maintenance" value={pendingMaintenance} icon={Wrench}        color="gold"   loading={mxRes.isLoading}  />
        <StatCard title="Open Incidents"      value={openIncidents}      icon={Users}         color="purple" loading={incRes.isLoading} />
      </div>

      {/* ── Charts row 1 ── */}
      <div className="chart-grid">
        <ChartCard title="Equipment by Status" subtitle="Current asset distribution">
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={eqStatusData} cx="50%" cy="50%" outerRadius={76} innerRadius={32} dataKey="value" paddingAngle={2}>
                {eqStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Equipment by Category" subtitle="Assets per category">
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={eqCategoryData} margin={{ top: 4, right: 4, left: -24, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10.5, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10.5, fill: '#94A3B8' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#F8FAFC' }} />
              <Bar dataKey="value" fill="#0E5E5E" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Alert Severity" subtitle="Alerts by priority level">
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={alertData} margin={{ top: 4, right: 4, left: -24, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10.5, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10.5, fill: '#94A3B8' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#F8FAFC' }} />
              <Bar dataKey="value" fill="#D9A441" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ── Charts row 2 ── */}
      <div className="chart-grid">
        <ChartCard title="Maintenance Overview" subtitle="Work order status breakdown">
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={maintenanceData} cx="50%" cy="50%" outerRadius={68} innerRadius={26} dataKey="value" paddingAngle={2}>
                {maintenanceData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Incident Status" subtitle="Open vs resolved incidents">
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={incidentData} margin={{ top: 4, right: 4, left: -24, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10.5, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10.5, fill: '#94A3B8' }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#F8FAFC' }} />
              <Bar dataKey="value" fill="#1FB6AE" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="IoT Device Status" subtitle="Connected device health">
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={iotStatusData} cx="50%" cy="50%" outerRadius={68} innerRadius={26} dataKey="value" paddingAngle={2}>
                {iotStatusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

    </div>
  )
}
