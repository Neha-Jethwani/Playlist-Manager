import Icon from './Icon.jsx'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-dark disabled:bg-accent/40',
  secondary: 'bg-accent-tint text-accent-dark hover:bg-accent/20 disabled:opacity-60',
  ghost: 'text-ink-soft hover:bg-paper-line disabled:opacity-40',
  danger: 'bg-coral text-white hover:bg-coral/90',
}
const sizes = { md: 'h-10 px-4 text-sm', sm: 'h-8 px-3 text-sm', icon: 'h-9 w-9' }

export default function Button({
  variant = 'primary', size = 'md', icon, children, className = '', type = 'button', ...rest
}) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-medium transition-colors disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} className="h-4 w-4" />}
      {children}
    </button>
  )
}
