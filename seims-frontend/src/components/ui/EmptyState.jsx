import { PackageOpen } from 'lucide-react'

export default function EmptyState({ title = 'No data found', description, action }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '56px 24px', textAlign: 'center',
    }}>
      <div style={{
        width: 48, height: 48,
        background: '#F8FAFC',
        border: '1px solid #E2E8F0',
        borderRadius: 12,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 16,
      }}>
        <PackageOpen size={20} strokeWidth={1.5} color="#CBD5E1" />
      </div>
      <h3 style={{ fontSize: 13.5, fontWeight: 600, color: '#64748B', marginBottom: 6, lineHeight: 1.3 }}>
        {title}
      </h3>
      {description && (
        <p style={{ fontSize: 12.5, color: '#94A3B8', marginBottom: 20, maxWidth: 280, lineHeight: 1.6 }}>
          {description}
        </p>
      )}
      {action}
    </div>
  )
}
