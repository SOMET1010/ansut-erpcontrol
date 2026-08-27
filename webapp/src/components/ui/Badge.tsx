import type { ReactNode } from 'react'
import clsx from 'clsx'

type Tone = 'neutral' | 'blue' | 'orange' | 'success' | 'warning' | 'danger'

const toneClasses: Record<Tone, string> = {
  neutral: 'bg-slate-100 text-slate-600',
  blue: 'bg-ansut-blue/10 text-ansut-blue',
  orange: 'bg-ansut-orange/10 text-ansut-orange',
  success: 'bg-status-success/10 text-status-success',
  warning: 'bg-status-warning/10 text-status-warning',
  danger: 'bg-status-danger/10 text-status-danger',
}

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        toneClasses[tone],
      )}
    >
      {children}
    </span>
  )
}
