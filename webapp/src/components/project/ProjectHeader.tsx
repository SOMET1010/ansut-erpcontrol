import { Link } from 'react-router-dom'
import { ArrowLeft, Pencil, ListPlus, Target, ShieldAlert, FileBarChart, Sparkles } from 'lucide-react'
import type { Projet } from '../../types'
import { HealthBadge } from '../ui/HealthScore'
import { Badge } from '../ui/Badge'
import { risqueNiveauConfig } from '../../lib/health'
import { formatMontantXOF, formatPct } from '../../lib/format'

const actions = [
  { label: 'Modifier', icon: Pencil },
  { label: 'Ajouter activité', icon: ListPlus },
  { label: 'Ajouter KPI', icon: Target },
  { label: 'Ajouter risque', icon: ShieldAlert },
  { label: 'Générer rapport', icon: FileBarChart },
  { label: 'Assistant IA', icon: Sparkles },
]

export function ProjectHeader({ projet }: { projet: Projet }) {
  const risqueCfg = risqueNiveauConfig[projet.niveauRisque]

  return (
    <div className="space-y-5">
      <Link to="/portefeuille" className="inline-flex items-center gap-1.5 text-sm font-medium text-ansut-blue hover:underline">
        <ArrowLeft size={16} />
        Projets
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900">{projet.nom}</h1>
            <Badge tone="blue">{projet.statut}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {projet.programme} · {projet.direction}
          </p>
        </div>
        <HealthBadge score={projet.scoreSante} size="lg" />
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-5">
        <Stat label="Avancement" value={formatPct(projet.progression)} />
        <Stat label="Budget" value={formatMontantXOF(projet.budgetTotal)} />
        <Stat label="KPI atteints" value={`${projet.kpiAtteints} / ${projet.kpiTotal}`} />
        <Stat
          label="Risques"
          value={String(projet.risques.length)}
          valueClass={risqueCfg.text}
        />
        <Stat label="Prochain jalon" value={`J-${projet.prochaineEcheanceJours}`} />
      </div>

      <div className="flex flex-wrap gap-2">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-ansut-blue hover:text-ansut-blue"
          >
            <action.icon size={14} />
            {action.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Stat({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <div>
      <div className="text-xs text-slate-500">{label}</div>
      <div className={`text-lg font-bold text-slate-900 ${valueClass ?? ''}`}>{value}</div>
    </div>
  )
}
