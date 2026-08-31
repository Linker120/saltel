export default function LoadingSpinner({ size = 'md', className = '' }) {
  const px = { sm: 16, md: 28, lg: 40 }[size] || 28
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }} className={className}>
      <svg
        style={{ width: px, height: px, color: '#0E5E5E' }}
        className="animate-spin"
        fill="none" viewBox="0 0 24 24"
      >
        <circle style={{ opacity: 0.2 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
        <path style={{ opacity: 0.85 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>
  )
}
