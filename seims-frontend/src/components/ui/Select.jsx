export default function Select({ label, error, options = [], placeholder, className = '', ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label style={{
          fontSize: 11, fontWeight: 700, textTransform: 'uppercase',
          letterSpacing: '0.08em', color: '#64748B', lineHeight: 1,
        }}>
          {label}
        </label>
      )}
      <select
        className={className}
        style={{
          width: '100%', height: 38,
          padding: '0 32px 0 14px',
          border: `1px solid ${error ? '#FCA5A5' : '#E2E8F0'}`,
          borderRadius: 8,
          fontSize: 13,
          color: '#1C2B3A',
          background: `#FFFFFF url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 12px center`,
          appearance: 'none',
          outline: 'none',
          cursor: 'pointer',
          transition: 'border-color 0.15s, box-shadow 0.15s',
        }}
        onFocus={e => {
          e.target.style.borderColor = error ? '#F87171' : '#0E5E5E'
          e.target.style.boxShadow = error ? '0 0 0 3px rgba(239,68,68,0.12)' : '0 0 0 3px rgba(14,94,94,0.12)'
        }}
        onBlur={e => {
          e.target.style.borderColor = error ? '#FCA5A5' : '#E2E8F0'
          e.target.style.boxShadow = 'none'
        }}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && (
        <p style={{ fontSize: 11.5, color: '#EF4444', display: 'flex', alignItems: 'center', gap: 4, lineHeight: 1 }}>
          <span>⚠</span>{error}
        </p>
      )}
    </div>
  )
}
