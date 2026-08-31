import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, CheckCircle, Cpu, Database, Wrench, Zap } from 'lucide-react'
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

export default function Reports() {
  const { data: equipment   = [] } = useQuery({ queryKey: ['equipment'],   queryFn: () => equipmentApi.getAll().then(r => r.data) })
  const { data: alerts      = [] } = useQuery({ queryKey: ['alerts'],      queryFn: () => alertApi.getAll().then(r => r.data) })
  const { data: incidents   = [] } = useQuery({ queryKey: ['incidents'],   queryFn: () => incidentApi.getAll().then(r => r.data) })
  const { data: maintenance = [] } = useQuery({ queryKey: ['maintenance'], queryFn: () => maintenanceApi.getAll().then(r => r.data) })
  const { data: iotDevices  = [] } = useQuery({ queryKey: ['iot-devices'], queryFn: () => iotApi.getAll().then(r => r.data) })

  const equipByStatus = Object.entries(
    equipment.reduce((acc, e) => { acc[e.status] = (acc[e.status] || 0) + 1; return acc }, {})
  ).map(([name, value]) => ({ name: name.replace(/_/g, ' '), value }))

  const maintByStatus = Object.entries(
    maintenance.reduce((acc, m) => { acc[m.status] = (acc[m.status] || 0) + 1; return acc }, {})
  ).map(([name, value]) => ({ name: name.replace(/_/g, ' '), value }))

  const incBySeverity = Object.entries(
    incidents.reduce((acc, i) => { acc[i.severity] = (acc[i.severity] || 0) + 1; return acc }, {})
  ).map(([name, value]) => ({ name, value }))

  const alertBySeverity = Object.entries(
    alerts.reduce((acc, a) => { acc[a.severity] = (acc[a.severity] || 0) + 1; return acc }, {})
  ).map(([name, value]) => ({ name, value }))

  const activeAlerts   = alerts.filter(a => a.status === 'ACTIVE').length
  const openIncidents  = incidents.filter(i => i.status === 'OPEN' || i.status === 'IN_PROGRESS').length
  const onlineDevices  = iotDevices.filter(d => d.status === 'ONLINE').length
  const scheduledMaint = maintenance.filter(m => m.status === 'SCHEDULED').length

  return (
    <div className="page-content">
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
    </div>
  )
}
