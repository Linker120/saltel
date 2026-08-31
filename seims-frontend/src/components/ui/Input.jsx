import { forwardRef } from 'react'

const Input = forwardRef(function Input({ label, error, hint, className = '', ...props }, ref) {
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
      <input
        ref={ref}
        className={className}
        style={{
          width: '100%', height: 38,
          padding: '0 14px',
          border: `1px solid ${error ? '#FCA5A5' : '#E2E8F0'}`,
          borderRadius: 8,
          fontSize: 13,
          color: '#1C2B3A',
          background: error ? '#FFF5F5' : '#FFFFFF',
          outline: 'none',
          transition: 'border-color 0.15s, box-shadow 0.15s',
        }}
        onFocus={e => {
          e.target.style.borderColor = error ? '#F87171' : '#0E5E5E'
          e.target.style.boxShadow = error
            ? '0 0 0 3px rgba(239,68,68,0.12)'
            : '0 0 0 3px rgba(14,94,94,0.12)'
        }}
        onBlur={e => {
          e.target.style.borderColor = error ? '#FCA5A5' : '#E2E8F0'
          e.target.style.boxShadow = 'none'
        }}
        {...props}
      />
      {error && (
        <p style={{ fontSize: 11.5, color: '#EF4444', display: 'flex', alignItems: 'center', gap: 4, lineHeight: 1 }}>
          <span>⚠</span>{error}
        </p>
      )}
      {hint && !error && (
        <p style={{ fontSize: 11.5, color: '#94A3B8', lineHeight: 1 }}>{hint}</p>
      )}
    </div>
  )
})

export default Input
