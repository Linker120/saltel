import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Battery, Edit2, Plus, Signal, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { z } from 'zod/v4'
import * as api from '../api/sensorApi'
import * as iotApi from '../api/iotDeviceApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import { useToast } from '../components/ui/Toast'

const schema = z.object({
  name:     z.string().min(1, 'Name is required'),
  unit:     z.string().optional(),
  status:   z.string().optional(),
  deviceId: z.string().min(1, 'Device is required'),
})

const TIME_FILTERS = ['Today', 'Last 7 days', 'Last 30 days', 'All time']

// deterministic sparkline data seeded from sensor id
function makeSparkline(seed = 1) {
  const pts = []
  let v = 30 + (seed * 17) % 40
  for (let i = 0; i < 10; i++) {
    v = Math.max(5, Math.min(95, v + ((seed + i) % 7) * 4 - 10))
    pts.push({ v })
  }
  return pts
}

function statusStyle(status) {
  switch (status?.toUpperCase()) {
    case 'ONLINE':  return { bg: '#DCFCE7', color: '#16A34A', label: 'ONLINE'  }
    case 'OFFLINE': return { bg: '#FEE2E2', color: '#DC2626', label: 'OFFLINE' }
    default:        return { bg: '#FEF3C7', color: '#D97706', label: 'WARNING' }
  }
}

function SensorCard({ sensor, devices, onEdit, onDelete }) {
  const spark = makeSparkline(sensor.id ?? 1)

  // Derive status: use sensor.status if set, otherwise inherit from parent IoT device
  const parentDevice = devices.find(d => d.id === sensor.deviceId)
  const effectiveStatus = sensor.status || parentDevice?.status || null
  const st = statusStyle(effectiveStatus)

  // fake battery / signal from id for demo
  const battery = sensor.battery ?? (((sensor.id ?? 1) * 37) % 95 + 5)
  const signal  = sensor.signal  ?? (((sensor.id ?? 1) * 53) % 90 + 10)

  return (
    <div style={{
      background: '#fff',
      borderRadius: 14,
      border: '1px solid #E8EDF2',
      boxShadow: '0 1px 4px 0 rgba(15,23,42,0.06)',
      padding: '18px 20px 14px',
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
      position: 'relative',
      transition: 'box-shadow 0.15s',
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px 0 rgba(15,23,42,0.10)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = '0 1px 4px 0 rgba(15,23,42,0.06)'}
    >
      {/* Top row: name + status badge */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: '#1C2B3A', lineHeight: 1.3 }}>{sensor.name}</span>
        <span style={{
          fontSize: 10.5, fontWeight: 700, letterSpacing: '0.04em',
          background: st.bg, color: st.color,
          borderRadius: 20, padding: '3px 10px', whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          {st.label}
        </span>
      </div>

      {/* Sparkline */}
      <div style={{ height: 72, marginBottom: 10 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={spark} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`sg-${sensor.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#1FB6AE" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#1FB6AE" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone" dataKey="v"
              stroke="#1FB6AE" strokeWidth={2}
              fill={`url(#sg-${sensor.id})`}
              dot={false} isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row: battery + signal */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#94A3B8' }}>
          <Battery size={13} strokeWidth={1.6} />
          {battery}%
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#94A3B8' }}>
          <Signal size={13} strokeWidth={1.6} />
          {signal}%
        </span>
      </div>

      {/* Hover action buttons */}
      <div style={{
        position: 'absolute', top: 10, right: 10,
        display: 'flex', gap: 4,
        opacity: 0, transition: 'opacity 0.15s',
      }}
        className="card-actions"
      >
        <button onClick={() => onEdit(sensor)}
          style={{ padding: '4px 6px', borderRadius: 7, border: 'none', background: '#F1F5F9', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
          <Edit2 size={11} color="#64748B" />
        </button>
        <button onClick={() => onDelete(sensor)}
          style={{ padding: '4px 6px', borderRadius: 7, border: 'none', background: '#FEF2F2', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
          <Trash2 size={11} color="#EF4444" />
        </button>
      </div>
    </div>
  )
}

export default function Sensors() {
  const qc    = useQueryClient()
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [timeFilter, setTime]   = useState('Today')
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [deleting, setDeleting] = useState(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['sensors'],     queryFn: () => api.getAll().then(r => r.data) })
  const { data: devices = [] }   = useQuery({ queryKey: ['iot-devices'], queryFn: () => iotApi.getAll().then(r => r.data) })

  const deviceOptions = devices.map(d => ({ value: String(d.id), label: d.deviceCode ?? d.name }))

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (editing) {
      setValue('name',     editing.name     || '')
      setValue('unit',     editing.unit     || '')
      setValue('status',   editing.status   || '')
      setValue('deviceId', editing.deviceId ? String(editing.deviceId) : '')
    } else reset()
  }, [editing, setValue, reset])

  const saveMutation = useMutation({
    mutationFn: (d) => {
      const payload = { ...d, deviceId: Number(d.deviceId) }
      return editing ? api.update(editing.id, payload) : api.create(payload)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['sensors'] }); toast(editing ? 'Sensor updated.' : 'Sensor created.', 'success'); closeModal() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to save.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['sensors'] }); toast('Sensor deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const closeModal = () => { setModal(false); setEditing(null); reset() }

  const filtered = data.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.deviceCode?.toLowerCase().includes(search.toLowerCase())
  )

  const getEffectiveStatus = (s) => s.status || devices.find(d => d.id === s.deviceId)?.status || null

  const online  = filtered.filter(s => getEffectiveStatus(s)?.toUpperCase() === 'ONLINE').length
  const offline = filtered.filter(s => getEffectiveStatus(s)?.toUpperCase() === 'OFFLINE').length
  const warning = filtered.filter(s => !['ONLINE','OFFLINE'].includes(getEffectiveStatus(s)?.toUpperCase())).length

  return (
    <div className="page-content">

      {/* ── Page header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1C2B3A', margin: 0, lineHeight: 1.25 }}>Real-time monitoring</h2>
          <p style={{ fontSize: 12.5, color: '#94A3B8', marginTop: 4, lineHeight: 1.5 }}>
            Device status across all locations · <span style={{ color: '#CBD5E1' }}>Demonstration data</span>
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {/* Time filter */}
          <select
            value={timeFilter}
            onChange={e => setTime(e.target.value)}
            style={{
              height: 40, padding: '0 36px 0 14px', border: '1px solid #E2E8F0', borderRadius: 10,
              fontSize: 13, background: `#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center`,
              appearance: 'none', outline: 'none', color: '#374151', cursor: 'pointer', minWidth: 160,
              boxShadow: '0 1px 3px 0 rgba(15,23,42,0.05)',
            }}
          >
            {TIME_FILTERS.map(t => <option key={t}>{t}</option>)}
          </select>

          {/* Search */}
          <div style={{ position: 'relative' }}>
            <input
              value={search} onChange={e => setSearch(e.target.value)} placeholder="Search sensors…"
              style={{ height: 40, paddingLeft: 14, paddingRight: 14, border: '1px solid #E2E8F0', borderRadius: 10, fontSize: 13, background: '#fff', outline: 'none', width: 180, color: '#1C2B3A', boxShadow: '0 1px 3px 0 rgba(15,23,42,0.05)' }}
              onFocus={e => { e.target.style.borderColor = '#0E5E5E'; e.target.style.boxShadow = '0 0 0 3px rgba(14,94,94,0.10)' }}
              onBlur={e  => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = '0 1px 3px 0 rgba(15,23,42,0.05)' }}
            />
          </div>

          <Button onClick={() => setModal(true)}><Plus size={14} />Add Sensor</Button>
        </div>
      </div>

      {/* ── Status summary pills ── */}
      {filtered.length > 0 && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { label: 'Online',  count: online,  bg: '#DCFCE7', color: '#16A34A' },
            { label: 'Warning', count: warning, bg: '#FEF3C7', color: '#D97706' },
            { label: 'Offline', count: offline, bg: '#FEE2E2', color: '#DC2626' },
          ].map(p => (
            <span key={p.label} style={{ fontSize: 12, fontWeight: 600, background: p.bg, color: p.color, borderRadius: 20, padding: '4px 12px' }}>
              {p.count} {p.label}
            </span>
          ))}
        </div>
      )}

      {/* ── Sensor card grid ── */}
      {isLoading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ height: 160, borderRadius: 14, background: '#F1F5F9', animation: 'pulse 1.5s ease-in-out infinite' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#CBD5E1' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📡</div>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#94A3B8' }}>No sensors found</p>
          <p style={{ fontSize: 12.5, color: '#CBD5E1', marginTop: 4 }}>Add your first sensor to start monitoring.</p>
          <div style={{ marginTop: 16 }}>
            <Button onClick={() => setModal(true)}><Plus size={13} />Add Sensor</Button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {filtered.map(s => (
            <SensorCard
              key={s.id}
              sensor={s}
              devices={devices}
              onEdit={s => { setEditing(s); setModal(true) }}
              onDelete={setDeleting}
            />
          ))}
        </div>
      )}

      {/* ── Modal ── */}
      <Modal open={modal} onClose={closeModal} title={editing ? 'Edit Sensor' : 'New Sensor'}>
        <form onSubmit={handleSubmit(d => saveMutation.mutate(d))} className="space-y-4">
          <Input label="Name *" placeholder="Temp Sensor A" error={errors.name?.message} {...register('name')} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Unit" placeholder="Celsius" {...register('unit')} />
            <Select label="Device *" options={deviceOptions} placeholder="Select device" error={errors.deviceId?.message} {...register('deviceId')} />
          </div>
          <Select label="Status" options={[{value:'ONLINE',label:'Online'},{value:'OFFLINE',label:'Offline'},{value:'WARNING',label:'Warning'}]} placeholder="Select status" {...register('status')} />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || saveMutation.isPending}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending}
        message={`Delete sensor "${deleting?.name}"?`} />

      {/* Card hover style */}
      <style>{`
        div:hover > .card-actions { opacity: 1 !important; }
      `}</style>
    </div>
  )
}
