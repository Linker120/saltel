import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'
import * as api from '../api/technicianApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import StatusBadge from '../components/ui/StatusBadge'
import { useToast } from '../components/ui/Toast'

const STATUSES = ['AVAILABLE','BUSY','OFF_DUTY'].map(s => ({ value: s, label: s.replace(/_/g,' ') }))

const schema = z.object({
  firstName:      z.string().min(1, 'First name is required'),
  lastName:       z.string().min(1, 'Last name is required'),
  email:          z.string().email('Valid email required'),
  phone:          z.string().optional(),
  specialization: z.string().optional(),
  status:         z.string().optional(),
})

export default function Technicians() {
  const qc    = useQueryClient()
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [deleting, setDeleting] = useState(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['technicians'], queryFn: () => api.getAll().then(r => r.data) })

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (editing) {
      setValue('firstName',      editing.firstName      || '')
      setValue('lastName',       editing.lastName       || '')
      setValue('email',          editing.email          || '')
      setValue('phone',          editing.phone          || '')
      setValue('specialization', editing.specialization || '')
      setValue('status',         editing.status         || '')
    } else reset()
  }, [editing, setValue, reset])

  const saveMutation = useMutation({
    mutationFn: (d) => editing ? api.update(editing.id, d) : api.create(d),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['technicians'] }); toast(editing ? 'Technician updated.' : 'Technician created.', 'success'); closeModal() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to save.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['technicians'] }); toast('Technician deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const closeModal = () => { setModal(false); setEditing(null); reset() }

  const filtered = data.filter(t =>
    `${t.firstName} ${t.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
    t.email?.toLowerCase().includes(search.toLowerCase()) ||
    t.specialization?.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    {
      key: 'name', label: 'Technician',
      render: r => (
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#0E5E5E]/10 flex items-center justify-center text-[#0E5E5E] text-[11px] font-bold shrink-0 select-none">
            {r.firstName?.[0]?.toUpperCase()}{r.lastName?.[0]?.toUpperCase()}
          </div>
          <span className="font-semibold text-slate-700 text-[13px]">{r.firstName} {r.lastName}</span>
        </div>
      )
    },
    { key: 'email',          label: 'Email',          render: r => <span className="text-[12.5px] text-slate-500">{r.email}</span> },
    { key: 'phone',          label: 'Phone',          render: r => <span className="text-[12.5px] text-slate-500">{r.phone || '—'}</span> },
    { key: 'specialization', label: 'Specialization', render: r => <span className="text-[12.5px] text-slate-500">{r.specialization || '—'}</span> },
    { key: 'status',         label: 'Status',         render: r => <StatusBadge status={r.status} /> },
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search technicians…"
            style={{ height:36, paddingLeft:32, paddingRight:14, border:'1px solid #E2E8F0', borderRadius:8, fontSize:13, background:'#fff', outline:'none', width:220, color:'#1C2B3A', transition:'border-color 0.15s, box-shadow 0.15s' }}
            onFocus={e=>{ e.target.style.borderColor='#0E5E5E'; e.target.style.boxShadow='0 0 0 3px rgba(14,94,94,0.10)' }}
            onBlur={e=>{ e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow='none' }} />
        </div>
        <Button onClick={() => setModal(true)}><Plus size={13} />Add Technician</Button>
      </div>

      <div style={{ background:'#fff', borderRadius:12, border:'1px solid #E2E8F0', boxShadow:'0 1px 3px 0 rgba(15,23,42,0.05)', overflow:'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={isLoading}
          emptyTitle="No technicians found" emptyDescription="Add your first technician."
          emptyAction={<Button size="sm" onClick={() => setModal(true)}><Plus size={12} />Add Technician</Button>}
        />
      </div>

      <Modal open={modal} onClose={closeModal} title={editing ? 'Edit Technician' : 'New Technician'}>
        <form onSubmit={handleSubmit(d => saveMutation.mutate(d))} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="First Name *" placeholder="John" error={errors.firstName?.message} {...register('firstName')} />
            <Input label="Last Name *"  placeholder="Doe"  error={errors.lastName?.message}  {...register('lastName')} />
          </div>
          <Input label="Email *" type="email" placeholder="john@santech.com" error={errors.email?.message} {...register('email')} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Phone" placeholder="+250788000001" {...register('phone')} />
            <Select label="Status" options={STATUSES} placeholder="Select status" {...register('status')} />
          </div>
          <Input label="Specialization" placeholder="Electrical Systems" {...register('specialization')} />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || saveMutation.isPending}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending}
        message={`Delete technician "${deleting?.firstName} ${deleting?.lastName}"?`} />
    </div>
  )
}
