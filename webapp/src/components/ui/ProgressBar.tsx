import clsx from 'clsx'

type Tone = 'blue' | 'orange' | 'success' | 'warning' | 'danger'

const toneClasses: Record<Tone, string> = {
  blue: 'bg-ansut-blue',
  orange: 'bg-ansut-orange',
  success: 'bg-status-success',
  warning: 'bg-status-warning',
  danger: 'bg-status-danger',
}

export function ProgressBar({
  value,
  tone = 'blue',
  size = 'md',
  showLabel = false,
}: {
  value: number
  tone?: Tone
  size?: 'sm' | 'md'
  showLabel?: boolean
}) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className="flex items-center gap-2">
      <div className={clsx('w-full overflow-hidden rounded-full bg-slate-200', size === 'sm' ? 'h-1.5' : 'h-2.5')}>
        <div
          className={clsx('h-full rounded-full transition-all', toneClasses[tone])}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && <span className="shrink-0 text-xs font-semibold text-slate-500">{Math.round(clamped)} %</span>}
    </div>
  )
}
