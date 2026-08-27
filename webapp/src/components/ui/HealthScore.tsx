import { scoreToNiveau, santeConfig } from '../../lib/health'
import clsx from 'clsx'

export function HealthBadge({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const niveau = scoreToNiveau(score)
  const cfg = santeConfig[niveau]
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full font-semibold',
        cfg.bg,
        cfg.text,
        size === 'lg' ? 'px-3 py-1.5 text-sm' : size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
      )}
    >
      <span className={clsx('h-2 w-2 rounded-full', cfg.dot)} />
      Score santé {score}/100 · {cfg.label}
    </span>
  )
}

export function HealthDot({ score }: { score: number }) {
  const cfg = santeConfig[scoreToNiveau(score)]
  return <span className={clsx('h-2.5 w-2.5 rounded-full', cfg.dot)} />
}
