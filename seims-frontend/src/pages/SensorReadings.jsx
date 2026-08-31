import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as api from '../api/sensorReadingApi'
import * as sensorApi from '../api/sensorApi'
import * as iotApi from '../api/iotDeviceApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import { useToast } from '../components/ui/Toast'

export default function SensorReadings() {
  const qc    = useQueryClient()
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [modal, setModal]       = useState(false)
  const [deleting, setDeleting] = useState(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['sensor-readings'], queryFn: () => api.getAll().then(r => r.data) })
  const { data: sensors = [] }   = useQuery({ queryKey: ['sensors'],         queryFn: () => sensorApi.getAll().then(r => r.data) })
  const { data: devices = [] }   = useQuery({ queryKey: ['iot-devices'],     queryFn: () => iotApi.getAll().then(r => r.data) })

  const sensorOptions = sensors.map(s => ({ value: String(s.id), label: s.name }))
  const deviceOptions = devices.map(d => ({ value: String(d.id), label: d.deviceCode }))

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const createMutation = useMutation({
    mutationFn: (d) => api.create({ value: Number(d.value), sensorId: Number(d.sensorId), deviceId: Number(d.deviceId) }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['sensor-readings'] }); toast('Reading recorded.', 'success'); setModal(false); reset() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to record.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['sensor-readings'] }); toast('Reading deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const filtered = data.filter(r =>
    r.sensorName?.toLowerCase().includes(search.toLowerCase()) ||
    r.deviceCode?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'value',      label: 'Value',       render: r => <span className="font-mono font-semibold text-slate-700 text-[13px]">{r.value}</span> },
    { key: 'sensorName', label: 'Sensor',      render: r => <span className="text-[12.5px] text-slate-700 font-medium">{r.sensorName  || '—'}</span> },
    { key: 'deviceCode', label: 'Device',      render: r => <span className="font-mono text-[11.5px] text-slate-400">{r.deviceCode || '—'}</span> },
    { key: 'recordedAt', label: 'Recorded At', render: r => <span className="text-[12px] text-slate-400">{r.recordedAt ? new Date(r.recordedAt).toLocaleString() : '—'}</span> },
    {
      key: 'actions', label: '',
      render: r => (
        <div className="flex items-center gap-1 justify-end">
          <button onClick={() => setDeleting(r)} className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors" aria-label="Delete"><Trash2 size={13} /></button>
        </div>
      )
    },
  ]

  return (
    <div className="page-content">
      <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:12 }}>
        <div style={{ position:'relative' }}>
          <Search size={13} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'#CBD5E1', pointerEvents:'none' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search readings…"
            style={{ height:36, paddingLeft:32, paddingRight:14, border:'1px solid #E2E8F0', borderRadius:8, fontSize:13, background:'#fff', outline:'none', width:220, color:'#1C2B3A', transition:'border-color 0.15s, box-shadow 0.15s' }}
            onFocus={e=>{ e.target.style.borderColor='#0E5E5E'; e.target.style.boxShadow='0 0 0 3px rgba(14,94,94,0.10)' }}
            onBlur={e=>{ e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow='none' }} />
        </div>
        <Button onClick={() => setModal(true)}><Plus size={13} />Record Reading</Button>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #E2E8F0', boxShadow:'0 1px 3px 0 rgba(15,23,42,0.05)', overflow:'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={isLoading}
          emptyTitle="No readings found" emptyDescription="Record your first sensor reading."
          emptyAction={<Button size="sm" onClick={() => setModal(true)}><Plus size={12} />Record Reading</Button>}
        />
      </div>

      <Modal open={modal} onClose={() => { setModal(false); reset() }} title="Record Sensor Reading">
        <form onSubmit={handleSubmit(d => createMutation.mutate(d))} className="space-y-4">
          <Input label="Value *" type="number" step="any" placeholder="72.5" {...register('value', { required: true })} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Sensor *" options={sensorOptions} placeholder="Select sensor" {...register('sensorId', { required: true })} />
            <Select label="Device *" options={deviceOptions} placeholder="Select device" {...register('deviceId', { required: true })} />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={() => { setModal(false); reset() }}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || createMutation.isPending}>Record</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending}
        message="Delete this sensor reading?" />
    </div>
  )
}
