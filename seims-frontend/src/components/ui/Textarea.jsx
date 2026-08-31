import { forwardRef } from 'react'

const Textarea = forwardRef(function Textarea({ label, error, hint, className = '', ...props }, ref) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-[0.07em] leading-none select-none">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        rows={3}
        className={[
          'w-full px-3 py-2 rounded-lg border text-[13px] text-[#1C2B3A] placeholder:text-[#B0BAC9] bg-white resize-none',
          'transition-all duration-150',
          'focus:outline-none focus:ring-2 focus:ring-[#0E5E5E]/15 focus:border-[#0E5E5E]',
          error
            ? 'border-red-300 bg-red-50/40 focus:ring-red-100 focus:border-red-400'
            : 'border-[#E4EAF0] hover:border-[#CBD5E1]',
          className,
        ].join(' ')}
        {...props}
      />
      {error && (
        <p className="text-[11px] text-red-500 flex items-center gap-1 leading-none">
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
      {hint && !error && (
        <p className="text-[11px] text-[#9CA3AF] leading-relaxed">{hint}</p>
      )}
    </div>
  )
})

export default Textarea
