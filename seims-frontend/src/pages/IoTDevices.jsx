import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'
import * as api from '../api/iotDeviceApi'
import * as equipmentApi from '../api/equipmentApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import StatusBadge from '../components/ui/StatusBadge'
import { useToast } from '../components/ui/Toast'

const STATUSES = ['ONLINE','OFFLINE','FAULTY'].map(s => ({ value: s, label: s }))

const schema = z.object({
  deviceCode:  z.string().min(1, 'Device code is required'),
  type:        z.string().min(1, 'Type is required'),
  status:      z.string().optional(),
  equipmentId: z.string().min(1, 'Equipment is required'),
})

export default function IoTDevices() {
  const qc    = useQueryClient()
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [deleting, setDeleting] = useState(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['iot-devices'],  queryFn: () => api.getAll().then(r => r.data) })
  const { data: equips = [] }    = useQuery({ queryKey: ['equipment'],    queryFn: () => equipmentApi.getAll().then(r => r.data) })

  const equipOptions = equips.map(e => ({ value: String(e.id), label: e.name }))

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (editing) {
      setValue('deviceCode',  editing.deviceCode  || '')
      setValue('type',        editing.type        || '')
      setValue('status',      editing.status      || '')
      setValue('equipmentId', editing.equipmentId ? String(editing.equipmentId) : '')
    } else reset()
  }, [editing, setValue, reset])

  const saveMutation = useMutation({
    mutationFn: (d) => {
      const payload = { ...d, equipmentId: Number(d.equipmentId) }
      return editing ? api.update(editing.id, payload) : api.create(payload)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['iot-devices'] }); toast(editing ? 'Device updated.' : 'Device created.', 'success'); closeModal() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to save.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['iot-devices'] }); toast('Device deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const closeModal = () => { setModal(false); setEditing(null); reset() }

  const filtered = data.filter(d =>
    d.deviceCode?.toLowerCase().includes(search.toLowerCase()) ||
    d.type?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'deviceCode',   label: 'Device Code', render: r => <span className="font-mono text-[12.5px] font-semibold text-slate-700">{r.deviceCode}</span> },
    { key: 'type',         label: 'Type',        render: r => <span className="text-[12.5px] text-slate-500">{r.type}</span> },
    { key: 'status',       label: 'Status',      render: r => <StatusBadge status={r.status} /> },
    { key: 'equipmentName',label: 'Equipment',   render: r => <span className="text-[12.5px] text-slate-500">{r.equipmentName || '—'}</span> },
    {
      key: 'actions', label: '',
      render: r => (
        <div className="flex items-center gap-1 justify-end">
          <button onClick={() => { setEditing(r); setModal(true) }} className="p-1.5 rounded-lg text-slate-300 hover:text-[#0E5E5E] hover:bg-slate-100 transition-colors" aria-label="Edit"><Edit2 size={13} /></button>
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search devices…"
            style={{ height:36, paddingLeft:32, paddingRight:14, border:'1px solid #E2E8F0', borderRadius:8, fontSize:13, background:'#fff', outline:'none', width:220, color:'#1C2B3A', transition:'border-color 0.15s, box-shadow 0.15s' }}
            onFocus={e=>{ e.target.style.borderColor='#0E5E5E'; e.target.style.boxShadow='0 0 0 3px rgba(14,94,94,0.10)' }}
            onBlur={e=>{ e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow='none' }} />
        </div>
        <Button onClick={() => setModal(true)}><Plus size={13} />Add Device</Button>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #E2E8F0', boxShadow:'0 1px 3px 0 rgba(15,23,42,0.05)', overflow:'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={isLoading}
          emptyTitle="No IoT devices found" emptyDescription="Register your first IoT device."
          emptyAction={<Button size="sm" onClick={() => setModal(true)}><Plus size={12} />Add Device</Button>}
        />
      </div>

      <Modal open={modal} onClose={closeModal} title={editing ? 'Edit IoT Device' : 'New IoT Device'}>
        <form onSubmit={handleSubmit(d => saveMutation.mutate(d))} className="space-y-4">
          <Input label="Device Code *" placeholder="DEV-2024-001" error={errors.deviceCode?.message} {...register('deviceCode')} />
          <Input label="Type *" placeholder="Temperature Gateway" error={errors.type?.message} {...register('type')} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Status"      options={STATUSES}    placeholder="Select status"    {...register('status')} />
            <Select label="Equipment *" options={equipOptions} placeholder="Select equipment" error={errors.equipmentId?.message} {...register('equipmentId')} />
          </div>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || saveMutation.isPending}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending}
        message={`Delete device "${deleting?.deviceCode}"?`} />
    </div>
  )
}
