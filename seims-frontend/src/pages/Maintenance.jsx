import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'
import * as api from '../api/maintenanceApi'
import * as equipmentApi from '../api/equipmentApi'
import * as technicianApi from '../api/technicianApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import StatusBadge from '../components/ui/StatusBadge'
import { useToast } from '../components/ui/Toast'

const TYPES    = ['PREVENTIVE','CORRECTIVE','PREDICTIVE'].map(s => ({ value: s, label: s }))
const STATUSES = ['SCHEDULED','IN_PROGRESS','COMPLETED','CANCELLED'].map(s => ({ value: s, label: s.replace(/_/g,' ') }))

const schema = z.object({
  type:          z.string().min(1, 'Type is required'),
  status:        z.string().optional(),
  scheduledDate: z.string().min(1, 'Scheduled date is required'),
  completedDate: z.string().optional(),
  notes:         z.string().optional(),
  equipmentId:   z.string().min(1, 'Equipment is required'),
  technicianId:  z.string().optional(),
})

export default function Maintenance() {
  const qc    = useQueryClient()
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [deleting, setDeleting] = useState(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['maintenance'],  queryFn: () => api.getAll().then(r => r.data) })
  const { data: equips = [] }    = useQuery({ queryKey: ['equipment'],    queryFn: () => equipmentApi.getAll().then(r => r.data) })
  const { data: techs = [] }     = useQuery({ queryKey: ['technicians'],  queryFn: () => technicianApi.getAll().then(r => r.data) })

  const equipOptions = equips.map(e => ({ value: String(e.id), label: e.name }))
  const techOptions  = techs.map(t => ({ value: String(t.id), label: `${t.firstName} ${t.lastName}` }))

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (editing) {
      setValue('type',          editing.type          || '')
      setValue('status',        editing.status        || '')
      setValue('scheduledDate', editing.scheduledDate || '')
      setValue('completedDate', editing.completedDate || '')
      setValue('notes',         editing.notes         || '')
      setValue('equipmentId',   editing.equipmentId   ? String(editing.equipmentId)  : '')
      setValue('technicianId',  editing.technicianId  ? String(editing.technicianId) : '')
    } else reset()
  }, [editing, setValue, reset])

  const saveMutation = useMutation({
    mutationFn: (d) => {
      const payload = { ...d, equipmentId: d.equipmentId ? Number(d.equipmentId) : null, technicianId: d.technicianId ? Number(d.technicianId) : null, completedDate: d.completedDate || null }
      return editing ? api.update(editing.id, payload) : api.create(payload)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['maintenance'] }); toast(editing ? 'Maintenance updated.' : 'Maintenance scheduled.', 'success'); closeModal() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to save.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['maintenance'] }); toast('Maintenance deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const closeModal = () => { setModal(false); setEditing(null); reset() }

  const filtered = data.filter(m =>
    m.equipmentName?.toLowerCase().includes(search.toLowerCase()) ||
    m.technicianName?.toLowerCase().includes(search.toLowerCase()) ||
    m.type?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'type',          label: 'Type',      render: r => <StatusBadge status={r.type} /> },
    { key: 'status',        label: 'Status',    render: r => <StatusBadge status={r.status} /> },
    { key: 'equipmentName', label: 'Equipment', render: r => <span className="text-[12.5px] text-slate-700 font-medium">{r.equipmentName  || '—'}</span> },
    { key: 'technicianName',label: 'Technician',render: r => <span className="text-[12.5px] text-slate-500">{r.technicianName || '—'}</span> },
    { key: 'scheduledDate', label: 'Scheduled', render: r => <span className="text-[12px] text-slate-500">{r.scheduledDate  || '—'}</span> },
    { key: 'completedDate', label: 'Completed', render: r => <span className="text-[12px] text-slate-500">{r.completedDate  || '—'}</span> },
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search maintenance…"
            style={{ height:36, paddingLeft:32, paddingRight:14, border:'1px solid #E2E8F0', borderRadius:8, fontSize:13, background:'#fff', outline:'none', width:220, color:'#1C2B3A', transition:'border-color 0.15s, box-shadow 0.15s' }}
            onFocus={e=>{ e.target.style.borderColor='#0E5E5E'; e.target.style.boxShadow='0 0 0 3px rgba(14,94,94,0.10)' }}
            onBlur={e=>{ e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow='none' }} />
        </div>
        <Button onClick={() => setModal(true)}><Plus size={13} />Schedule Maintenance</Button>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #E2E8F0', boxShadow:'0 1px 3px 0 rgba(15,23,42,0.05)', overflow:'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={isLoading}
          emptyTitle="No maintenance records" emptyDescription="Schedule your first maintenance."
          emptyAction={<Button size="sm" onClick={() => setModal(true)}><Plus size={12} />Schedule</Button>}
        />
      </div>

      <Modal open={modal} onClose={closeModal} title={editing ? 'Edit Maintenance' : 'Schedule Maintenance'}>
        <form onSubmit={handleSubmit(d => saveMutation.mutate(d))} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Select label="Type *"  options={TYPES}    placeholder="Select type"   error={errors.type?.message} {...register('type')} />
            <Select label="Status"  options={STATUSES} placeholder="Select status"                              {...register('status')} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Scheduled Date *" type="date" error={errors.scheduledDate?.message} {...register('scheduledDate')} />
            <Input label="Completed Date"   type="date" {...register('completedDate')} />
          </div>
          <Select label="Equipment *"  options={equipOptions} placeholder="Select equipment"  error={errors.equipmentId?.message} {...register('equipmentId')} />
          <Select label="Technician"   options={techOptions}  placeholder="Assign technician" {...register('technicianId')} />
          <Input  label="Notes"        placeholder="Add any notes…" {...register('notes')} />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || saveMutation.isPending}>{editing ? 'Update' : 'Schedule'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending}
        message={`Delete this maintenance record for "${deleting?.equipmentName}"?`} />
    </div>
  )
}
