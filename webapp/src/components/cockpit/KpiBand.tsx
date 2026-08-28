import type { LucideIcon } from 'lucide-react'
import {
  FolderKanban,
  Rocket,
  PlayCircle,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Wallet,
  TrendingUp,
  Target,
  Clock,
} from 'lucide-react'
import clsx from 'clsx'
import { Card } from '../ui/Card'
import { formatMontantXOF, formatPct } from '../../lib/format'

interface KpiItem {
  label: string
  value: string
  icon: LucideIcon
  tone?: 'neutral' | 'danger' | 'success'
}

export function KpiBand({
  stats,
}: {
  stats: ReturnType<typeof import('../../lib/stats').computePortfolioStats>
}) {
  const items: KpiItem[] = [
    { label: 'Total projets', value: String(stats.total), icon: FolderKanban },
    { label: 'En préparation', value: String(stats.enPreparation), icon: Rocket },
    { label: 'En exécution', value: String(stats.enExecution), icon: PlayCircle },
    { label: 'Projets à risque', value: String(stats.aRisque), icon: AlertTriangle, tone: 'danger' },
    { label: 'Projets critiques', value: String(stats.critiques), icon: Flame, tone: 'danger' },
    { label: 'Terminés', value: String(stats.termines), icon: CheckCircle2, tone: 'success' },
    { label: 'Budget global', value: formatMontantXOF(stats.budgetGlobal), icon: Wallet },
    { label: 'Budget engagé', value: formatMontantXOF(stats.budgetEngage), icon: Wallet },
    { label: 'Budget consommé', value: formatMontantXOF(stats.budgetConsomme), icon: Wallet },
    { label: 'Taux exécution physique', value: formatPct(stats.tauxPhysique), icon: TrendingUp },
    { label: 'Taux exécution financière', value: formatPct(stats.tauxFinancier), icon: TrendingUp },
    { label: 'KPI atteints', value: String(stats.kpiAtteints), icon: Target, tone: 'success' },
    { label: 'KPI en retard', value: String(stats.kpiRetard), icon: Clock, tone: 'danger' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {items.map((item) => (
        <Card key={item.label} className="flex items-start gap-3 p-4">
          <div
            className={clsx(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
              item.tone === 'danger'
                ? 'bg-status-danger/10 text-status-danger'
                : item.tone === 'success'
                  ? 'bg-status-success/10 text-status-success'
                  : 'bg-ansut-blue/10 text-ansut-blue',
            )}
          >
            <item.icon size={18} />
          </div>
          <div className="min-w-0">
            <div className="truncate text-xs font-medium text-slate-500">{item.label}</div>
            <div className="text-lg font-bold text-slate-900">{item.value}</div>
          </div>
        </Card>
      ))}
    </div>
  )
}
