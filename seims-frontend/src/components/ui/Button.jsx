export default function Button({ children, variant = 'primary', size = 'md', loading, className = '', ...props }) {
  const base = [
    'inline-flex items-center justify-center font-semibold',
    'transition-all duration-150 select-none cursor-pointer',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
  ].join(' ')

  const variants = {
    primary:   'bg-[#0E5E5E] text-white hover:bg-[#094848] active:bg-[#073838] focus-visible:ring-[#0E5E5E]/50 shadow-sm hover:shadow-md rounded-xl',
    secondary: 'bg-white text-[#0E5E5E] border border-[#0E5E5E]/20 hover:bg-[#E6F2F2] hover:border-[#0E5E5E]/40 focus-visible:ring-[#0E5E5E]/30 rounded-xl',
    danger:    'bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus-visible:ring-red-400/50 shadow-sm hover:shadow-md rounded-xl',
    ghost:     'text-[#64748B] hover:text-[#1C2B3A] hover:bg-[#F0F4F8] focus-visible:ring-[#8C99AC]/40 rounded-lg',
    gold:      'bg-[#D9A441] text-white hover:bg-[#C4933A] focus-visible:ring-[#D9A441]/50 shadow-sm hover:shadow-md rounded-xl',
    outline:   'bg-transparent text-[#374151] border border-[#E2E8F0] hover:bg-[#F0F4F8] hover:border-[#CBD5E1] focus-visible:ring-[#8C99AC]/40 rounded-xl',
  }

  const sizes = {
    xs: 'h-7    px-3    text-[11.5px] gap-1.5',
    sm: 'h-9    px-4    text-[12.5px] gap-1.5',
    md: 'h-10   px-5    text-[13px]   gap-2',
    lg: 'h-11   px-6    text-[13.5px] gap-2',
    xl: 'h-12   px-7    text-[14px]   gap-2',
  }

  return (
    <button
      className={`${base} ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <svg
          className="animate-spin shrink-0"
          style={{ width: size === 'xs' || size === 'sm' ? 12 : 14, height: size === 'xs' || size === 'sm' ? 12 : 14 }}
          fill="none" viewBox="0 0 24 24" aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : null}
      {children}
    </button>
  )
}
