export default function StatCard({ title, value, icon: Icon, color = 'teal', loading }) {
  const palette = {
    teal:   { iconBg: 'rgba(14,94,94,0.08)',   iconColor: '#0E5E5E',   bar: '#0E5E5E'   },
    gold:   { iconBg: 'rgba(217,164,65,0.10)',  iconColor: '#D9A441',   bar: '#D9A441'   },
    blue:   { iconBg: 'rgba(176,217,255,0.45)', iconColor: '#2563EB',   bar: '#3B82F6'   },
    red:    { iconBg: 'rgba(239,68,68,0.08)',   iconColor: '#EF4444',   bar: '#EF4444'   },
    green:  { iconBg: 'rgba(16,185,129,0.08)',  iconColor: '#059669',   bar: '#10B981'   },
    purple: { iconBg: 'rgba(139,92,246,0.08)',  iconColor: '#7C3AED',   bar: '#8B5CF6'   },
  }
  const c = palette[color] || palette.teal

  return (
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: 12,
        border: '1px solid #E2E8F0',
        boxShadow: '0 1px 3px 0 rgba(15,23,42,0.05)',
        padding: '12px 14px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 4px 12px -2px rgba(15,23,42,0.10)'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(15,23,42,0.05)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Left accent bar */}
      <div style={{
        position: 'absolute', left: 0, top: 12, bottom: 12,
        width: 3, borderRadius: '0 3px 3px 0',
        background: c.bar, opacity: 0.65,
      }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, paddingLeft: 8 }}>
        {/* Text */}
        <div style={{ minWidth: 0, flex: 1 }}>
          <p style={{
            fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.08em', color: '#94A3B8', lineHeight: 1,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {title}
          </p>
          <p style={{
            fontSize: 24, fontWeight: 700, color: '#1C2B3A',
            lineHeight: 1, marginTop: 6,
            letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums',
          }}>
            {loading
              ? <span className="skeleton" style={{ display: 'inline-block', width: 56, height: 28, borderRadius: 6 }} />
              : (value ?? '—')
            }
          </p>
        </div>

        {/* Icon */}
        <div style={{
          width: 34, height: 34, borderRadius: 8,
          background: c.iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={18} strokeWidth={1.8} color={c.iconColor} />
        </div>
      </div>
    </div>
  )
}
