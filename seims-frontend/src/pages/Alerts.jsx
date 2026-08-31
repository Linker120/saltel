import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Bell, Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'
import * as api from '../api/alertApi'
import * as equipmentApi from '../api/equipmentApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import StatusBadge from '../components/ui/StatusBadge'
import { useToast } from '../components/ui/Toast'

const SEVERITIES = ['LOW','MEDIUM','HIGH','CRITICAL'].map(s => ({ value: s, label: s }))
const STATUSES   = ['ACTIVE','ACKNOWLEDGED','RESOLVED'].map(s => ({ value: s, label: s }))

const schema = z.object({
  type:        z.string().min(1, 'Type is required'),
  message:     z.string().min(1, 'Message is required'),
  severity:    z.string().min(1, 'Severity is required'),
  status:      z.string().optional(),
  equipmentId: z.string().min(1, 'Equipment is required'),
})

export default function Alerts() {
  const qc    = useQueryClient()
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [deleting, setDeleting] = useState(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['alerts'],    queryFn: () => api.getAll().then(r => r.data) })
  const { data: equips = [] }    = useQuery({ queryKey: ['equipment'], queryFn: () => equipmentApi.getAll().then(r => r.data) })

  const equipOptions = equips.map(e => ({ value: String(e.id), label: e.name }))

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (editing) {
      setValue('type',        editing.type        || '')
      setValue('message',     editing.message     || '')
      setValue('severity',    editing.severity    || '')
      setValue('status',      editing.status      || '')
      setValue('equipmentId', editing.equipmentId ? String(editing.equipmentId) : '')
    } else reset()
  }, [editing, setValue, reset])

  const saveMutation = useMutation({
    mutationFn: (d) => {
      const payload = { ...d, equipmentId: Number(d.equipmentId) }
      return editing ? api.update(editing.id, payload) : api.create(payload)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['alerts'] }); toast(editing ? 'Alert updated.' : 'Alert created.', 'success'); closeModal() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to save.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['alerts'] }); toast('Alert deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const acknowledgeMutation = useMutation({
    mutationFn: (id) => api.acknowledge(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['alerts'] }); toast('Alert acknowledged.', 'success') },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to acknowledge.', 'error'),
  })

  const closeModal = () => { setModal(false); setEditing(null); reset() }

  const filtered = data.filter(a =>
    a.message?.toLowerCase().includes(search.toLowerCase()) ||
    a.type?.toLowerCase().includes(search.toLowerCase()) ||
    a.equipmentName?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'type',         label: 'Type',      render: r => <span className="font-semibold text-slate-700 text-[12.5px]">{r.type}</span> },
    { key: 'message',      label: 'Message',   render: r => <span className="text-[12px] text-slate-500 line-clamp-2 max-w-xs">{r.message}</span> },
    { key: 'severity',     label: 'Severity',  render: r => <StatusBadge status={r.severity} /> },
    { key: 'status',       label: 'Status',    render: r => <StatusBadge status={r.status} /> },
    { key: 'equipmentName',label: 'Equipment', render: r => <span className="text-[12.5px] text-slate-500">{r.equipmentName || '—'}</span> },
    { key: 'createdAt',    label: 'Created',   render: r => <span className="text-[12px] text-slate-400">{r.createdAt ? new Date(r.createdAt).toLocaleDateString() : '—'}</span> },
    {
      key: 'actions', label: '',
      render: r => (
        <div className="flex items-center gap-1 justify-end">
          {r.status === 'ACTIVE' && (
            <button onClick={() => acknowledgeMutation.mutate(r.id)} title="Acknowledge"
              className="p-1.5 rounded-lg text-slate-300 hover:text-blue-600 hover:bg-blue-50 transition-colors" aria-label="Acknowledge">
              <Bell size={13} />
            </button>
          )}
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search alerts…"
            style={{ height:36, paddingLeft:32, paddingRight:14, border:'1px solid #E2E8F0', borderRadius:8, fontSize:13, background:'#fff', outline:'none', width:220, color:'#1C2B3A', transition:'border-color 0.15s, box-shadow 0.15s' }}
            onFocus={e=>{ e.target.style.borderColor='#0E5E5E'; e.target.style.boxShadow='0 0 0 3px rgba(14,94,94,0.10)' }}
            onBlur={e=>{ e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow='none' }} />
        </div>
        <Button onClick={() => setModal(true)}><Plus size={13} />New Alert</Button>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #E2E8F0', boxShadow:'0 1px 3px 0 rgba(15,23,42,0.05)', overflow:'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={isLoading}
          emptyTitle="No alerts" emptyDescription="No active alerts in the system."
          emptyAction={<Button size="sm" onClick={() => setModal(true)}><Plus size={12} />New Alert</Button>}
        />
      </div>

      <Modal open={modal} onClose={closeModal} title={editing ? 'Edit Alert' : 'New Alert'}>
        <form onSubmit={handleSubmit(d => saveMutation.mutate(d))} className="space-y-4">
          <Input label="Type *"    placeholder="TEMPERATURE_THRESHOLD" error={errors.type?.message}    {...register('type')} />
          <Input label="Message *" placeholder="Describe the alert…"   error={errors.message?.message} {...register('message')} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Severity *" options={SEVERITIES} placeholder="Select severity" error={errors.severity?.message} {...register('severity')} />
            <Select label="Status"     options={STATUSES}   placeholder="Select status"   {...register('status')} />
          </div>
          <Select label="Equipment *" options={equipOptions} placeholder="Select equipment" error={errors.equipmentId?.message} {...register('equipmentId')} />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || saveMutation.isPending}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending}
        message={`Delete alert "${deleting?.type}"?`} />
    </div>
  )
}
