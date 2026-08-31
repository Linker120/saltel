import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit2, MapPin, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'
import * as api from '../api/locationApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import { useToast } from '../components/ui/Toast'

const schema = z.object({
  name:     z.string().min(1, 'Name is required'),
  building: z.string().optional(),
  floor:    z.string().optional(),
  room:     z.string().optional(),
})

export default function Locations() {
  const qc = useQueryClient()
  const toast = useToast()
  const [search, setSearch]     = useState('')
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [deleting, setDeleting] = useState(null)

  const { data = [], isLoading } = useQuery({ queryKey: ['locations'], queryFn: () => api.getAll().then(r => r.data) })

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (editing) {
      setValue('name', editing.name)
      setValue('building', editing.building || '')
      setValue('floor', editing.floor || '')
      setValue('room', editing.room || '')
    } else reset()
  }, [editing, setValue, reset])

  const saveMutation = useMutation({
    mutationFn: (d) => editing ? api.update(editing.id, d) : api.create(d),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['locations'] }); toast(editing ? 'Location updated.' : 'Location created.', 'success'); closeModal() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to save location.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['locations'] }); toast('Location deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const closeModal = () => { setModal(false); setEditing(null); reset() }

  const filtered = data.filter(l => l.name?.toLowerCase().includes(search.toLowerCase()))

  const columns = [
    { key: 'name',     label: 'Name',     render: r => <span className="font-semibold text-slate-700 text-[13px] flex items-center gap-1.5"><MapPin size={11} className="text-[#0E5E5E] shrink-0" />{r.name}</span> },
    { key: 'building', label: 'Building', render: r => <span className="text-[12.5px] text-slate-500">{r.building || '—'}</span> },
    { key: 'floor',    label: 'Floor',    render: r => <span className="text-[12.5px] text-slate-500">{r.floor    || '—'}</span> },
    { key: 'room',     label: 'Room',     render: r => <span className="text-[12.5px] text-slate-500">{r.room     || '—'}</span> },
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
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ position: 'relative' }}>
          <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#CBD5E1', pointerEvents: 'none' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search locations…"
            style={{ height: 36, paddingLeft: 32, paddingRight: 14, border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 13, background: '#fff', outline: 'none', width: 220, color: '#1C2B3A', transition: 'border-color 0.15s, box-shadow 0.15s' }}
            onFocus={e => { e.target.style.borderColor = '#0E5E5E'; e.target.style.boxShadow = '0 0 0 3px rgba(14,94,94,0.10)' }}
            onBlur={e => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none' }} />
        </div>
        <Button onClick={() => setModal(true)}><Plus size={13} />Add Location</Button>
      </div>

      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', boxShadow: '0 1px 3px 0 rgba(15,23,42,0.05)', overflow: 'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={isLoading}
          emptyTitle="No locations found" emptyDescription="Add your first location."
          emptyAction={<Button size="sm" onClick={() => setModal(true)}><Plus size={12} />Add Location</Button>}
        />
      </div>

      <Modal open={modal} onClose={closeModal} title={editing ? 'Edit Location' : 'New Location'}>
        <form onSubmit={handleSubmit(d => saveMutation.mutate(d))} className="space-y-4">
          <Input label="Name *" placeholder="e.g. Server Room A" error={errors.name?.message} {...register('name')} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Building" placeholder="Building 1" {...register('building')} />
            <Input label="Floor"    placeholder="2nd"        {...register('floor')}    />
          </div>
          <Input label="Room" placeholder="Room 201" {...register('room')} />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || saveMutation.isPending}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending}
        message={`Delete location "${deleting?.name}"?`} />
    </div>
  )
}
