import Icon from './Icon.jsx'

export default function EmptyState({ icon = 'music', title, text, children }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-paper-line px-6 py-10 text-center">
      <span className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-accent-tint text-accent">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <p className="font-bold">{title}</p>
      {text && <p className="mt-1 max-w-xs text-sm text-ink-soft">{text}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}
