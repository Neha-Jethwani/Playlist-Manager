import { forwardRef, useId } from 'react'

const Input = forwardRef(function Input({ label, error, className = '', ...rest }, ref) {
  const id = useId()
  return (
    <div className={className}>
      {label && <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink-soft">{label}</label>}
      <input
        id={id}
        ref={ref}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`h-10 w-full rounded-xl border bg-paper-card px-3 text-sm placeholder:text-ink-mute ${error ? 'border-coral' : 'border-paper-line'}`}
        {...rest}
      />
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-coral">{error}</p>}
    </div>
  )
})
export default Input
