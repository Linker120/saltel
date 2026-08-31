const configs = {
  ACTIVE:            { bg: '#ECFDF5', text: '#059669', dot: '#10B981' },
  INACTIVE:          { bg: '#F8FAFC', text: '#64748B', dot: '#94A3B8' },
  UNDER_MAINTENANCE: { bg: '#FFFBEB', text: '#B45309', dot: '#F59E0B' },
  DECOMMISSIONED:    { bg: '#FEF2F2', text: '#DC2626', dot: '#EF4444' },
  ONLINE:            { bg: '#ECFDF5', text: '#059669', dot: '#10B981' },
  OFFLINE:           { bg: '#F8FAFC', text: '#64748B', dot: '#94A3B8' },
  FAULTY:            { bg: '#FEF2F2', text: '#DC2626', dot: '#EF4444' },
  AVAILABLE:         { bg: '#ECFDF5', text: '#059669', dot: '#10B981' },
  BUSY:              { bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  OFF_DUTY:          { bg: '#F8FAFC', text: '#64748B', dot: '#94A3B8' },
  SCHEDULED:         { bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  IN_PROGRESS:       { bg: '#FFFBEB', text: '#B45309', dot: '#F59E0B' },
  COMPLETED:         { bg: '#ECFDF5', text: '#059669', dot: '#10B981' },
  CANCELLED:         { bg: '#FEF2F2', text: '#DC2626', dot: '#EF4444' },
  OPEN:              { bg: '#FEF2F2', text: '#B91C1C', dot: '#EF4444' },
  RESOLVED:          { bg: '#ECFDF5', text: '#059669', dot: '#10B981' },
  CLOSED:            { bg: '#F8FAFC', text: '#64748B', dot: '#94A3B8' },
  ACKNOWLEDGED:      { bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  LOW:               { bg: '#F8FAFC', text: '#64748B', dot: '#94A3B8' },
  MEDIUM:            { bg: '#FFFBEB', text: '#B45309', dot: '#F59E0B' },
  HIGH:              { bg: '#FFF7ED', text: '#C2410C', dot: '#F97316' },
  CRITICAL:          { bg: '#FEF2F2', text: '#B91C1C', dot: '#EF4444' },
  PREVENTIVE:        { bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  CORRECTIVE:        { bg: '#FFF7ED', text: '#C2410C', dot: '#F97316' },
  PREDICTIVE:        { bg: '#F5F3FF', text: '#6D28D9', dot: '#8B5CF6' },
  ADMIN:             { bg: '#F5F3FF', text: '#6D28D9', dot: '#8B5CF6' },
  TECHNICIAN:        { bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  USER:              { bg: '#F8FAFC', text: '#64748B', dot: '#94A3B8' },
}

export default function StatusBadge({ status }) {
  const c = configs[status] || { bg: '#F8FAFC', text: '#64748B', dot: '#94A3B8' }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 8px',
      borderRadius: 6,
      fontSize: 11, fontWeight: 600,
      letterSpacing: '0.02em',
      background: c.bg, color: c.text,
      whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: c.dot, flexShrink: 0 }} />
      {status?.replace(/_/g, ' ')}
    </span>
  )
}
