import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'
import * as api from '../api/equipmentApi'
import * as categoryApi from '../api/categoryApi'
import * as locationApi from '../api/locationApi'
import Button from '../components/ui/Button'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import DataTable from '../components/ui/DataTable'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import Select from '../components/ui/Select'
import StatusBadge from '../components/ui/StatusBadge'
import { useToast } from '../components/ui/Toast'

const STATUSES = ['ACTIVE','INACTIVE','UNDER_MAINTENANCE','DECOMMISSIONED'].map(s => ({ value: s, label: s.replace(/_/g,' ') }))

const schema = z.object({
  name:         z.string().min(1, 'Name is required'),
  serialNumber: z.string().optional(),
  status:       z.string().optional(),
  categoryId:   z.string().optional(),
  locationId:   z.string().optional(),
})

export default function Equipment() {
  const qc = useQueryClient()
  const toast = useToast()
  const [search, setSearch]       = useState('')
  const [statusFilter, setStatus] = useState('')
  const [modal, setModal]         = useState(false)
  const [editing, setEditing]     = useState(null)
  const [deleting, setDeleting]   = useState(null)

  const { data = [],      isLoading }  = useQuery({ queryKey: ['equipment'],  queryFn: () => api.getAll().then(r => r.data) })
  const { data: cats = [] }            = useQuery({ queryKey: ['categories'], queryFn: () => categoryApi.getAll().then(r => r.data) })
  const { data: locs = [] }            = useQuery({ queryKey: ['locations'],  queryFn: () => locationApi.getAll().then(r => r.data) })

  const catOptions = cats.map(c => ({ value: String(c.id), label: c.name }))
  const locOptions = locs.map(l => ({ value: String(l.id), label: l.name }))

  const { register, handleSubmit, reset, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (editing) {
      setValue('name',         editing.name         || '')
      setValue('serialNumber', editing.serialNumber || '')
      setValue('status',       editing.status       || '')
      setValue('categoryId',   editing.categoryId ? String(editing.categoryId) : '')
      setValue('locationId',   editing.locationId ? String(editing.locationId) : '')
    } else reset()
  }, [editing, setValue, reset])

  const saveMutation = useMutation({
    mutationFn: (d) => {
      const payload = { ...d, categoryId: d.categoryId ? Number(d.categoryId) : null, locationId: d.locationId ? Number(d.locationId) : null }
      return editing ? api.update(editing.id, payload) : api.create(payload)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['equipment'] }); toast(editing ? 'Equipment updated.' : 'Equipment created.', 'success'); closeModal() },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to save.', 'error'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => api.remove(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['equipment'] }); toast('Equipment deleted.', 'success'); setDeleting(null) },
    onError:   (e) => toast(e.response?.data?.error || 'Failed to delete.', 'error'),
  })

  const closeModal = () => { setModal(false); setEditing(null); reset() }

  const filtered = data.filter(e => {
    const matchSearch = e.name?.toLowerCase().includes(search.toLowerCase()) || e.serialNumber?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || e.status === statusFilter
    return matchSearch && matchStatus
  })

  const columns = [
    { key: 'name',         label: 'Name',          render: r => <span className="font-semibold text-slate-700 text-[13px]">{r.name}</span> },
    { key: 'serialNumber', label: 'Serial Number',  render: r => <span className="font-mono text-[11.5px] text-slate-400">{r.serialNumber || '—'}</span> },
    { key: 'status',       label: 'Status',         render: r => <StatusBadge status={r.status} /> },
    { key: 'categoryName', label: 'Category',       render: r => <span className="text-[12.5px] text-slate-500">{r.categoryName || '—'}</span> },
    { key: 'locationName', label: 'Location',       render: r => <span className="text-[12.5px] text-slate-500">{r.locationName || '—'}</span> },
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
      {/* Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#CBD5E1', pointerEvents: 'none' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search equipment…"
              style={{ height: 36, paddingLeft: 32, paddingRight: 14, border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 13, background: '#fff', outline: 'none', width: 220, color: '#1C2B3A', transition: 'border-color 0.15s, box-shadow 0.15s' }}
              onFocus={e => { e.target.style.borderColor = '#0E5E5E'; e.target.style.boxShadow = '0 0 0 3px rgba(14,94,94,0.10)' }}
              onBlur={e => { e.target.style.borderColor = '#E2E8F0'; e.target.style.boxShadow = 'none' }} />
          </div>
          <select value={statusFilter} onChange={e => setStatus(e.target.value)}
            style={{ height: 36, padding: '0 32px 0 12px', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 13, background: `#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 10px center`, appearance: 'none', outline: 'none', color: '#374151', cursor: 'pointer' }}>
            <option value="">All Statuses</option>
            {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <Button onClick={() => setModal(true)}><Plus size={13} />Add Equipment</Button>
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #E2E8F0', boxShadow: '0 1px 3px 0 rgba(15,23,42,0.05)', overflow: 'hidden' }}>
        <DataTable columns={columns} data={filtered} loading={isLoading}
          emptyTitle="No equipment found" emptyDescription="Add your first equipment asset."
          emptyAction={<Button size="sm" onClick={() => setModal(true)}><Plus size={12} />Add Equipment</Button>}
        />
      </div>

      {/* Modal */}
      <Modal open={modal} onClose={closeModal} title={editing ? 'Edit Equipment' : 'New Equipment'}>
        <form onSubmit={handleSubmit(d => saveMutation.mutate(d))} className="space-y-4">
          <Input label="Name *" placeholder="Equipment name" error={errors.name?.message} {...register('name')} />
          <Input label="Serial Number" placeholder="SN-2024-001" {...register('serialNumber')} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Status" options={STATUSES} placeholder="Select status" {...register('status')} />
            <Select label="Category" options={catOptions} placeholder="Select category" {...register('categoryId')} />
          </div>
          <Select label="Location" options={locOptions} placeholder="Select location" {...register('locationId')} />
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>Cancel</Button>
            <Button type="submit" loading={isSubmitting || saveMutation.isPending}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} onConfirm={() => deleteMutation.mutate(deleting.id)} loading={deleteMutation.isPending} message={`Delete equipment "${deleting?.name}"?`} />
    </div>
  )
}
