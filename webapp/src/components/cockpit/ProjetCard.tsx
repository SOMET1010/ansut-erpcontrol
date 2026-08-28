import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import type { Projet } from '../../types'
import { Card } from '../ui/Card'
import { ProgressBar } from '../ui/ProgressBar'
import { HealthBadge } from '../ui/HealthScore'
import { santeConfig } from '../../lib/health'
import { formatMontantXOF, formatPct } from '../../lib/format'

export function ProjetCard({ projet }: { projet: Projet }) {
  return (
    <Link to={`/projets/${projet.id}`}>
      <Card className="flex h-full flex-col gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-md">
        <div>
          <div className="text-sm font-medium text-ansut-blue">{projet.programme}</div>
          <h3 className="text-lg font-bold text-slate-900">{projet.nom}</h3>
          <div className="mt-1 text-xs text-slate-500">
            {projet.direction} · {projet.chefProjet}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <div className="text-xs text-slate-500">Progression</div>
            <div className="font-semibold text-slate-900">{formatPct(projet.progression)}</div>
            <ProgressBar value={projet.progression} tone="blue" size="sm" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Budget consommé</div>
            <div className="font-semibold text-slate-900">
              {formatPct((projet.budgetConsomme / projet.budgetTotal) * 100)}
            </div>
            <ProgressBar value={(projet.budgetConsomme / projet.budgetTotal) * 100} tone="orange" size="sm" />
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock size={14} />
          Prochain jalon : <span className="font-medium text-slate-700">{projet.prochainJalon}</span> — J-
          {projet.prochaineEcheanceJours}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {projet.axesSante.map((axe) => (
            <span
              key={axe.label}
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${santeConfig[axe.etat].bg} ${santeConfig[axe.etat].text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${santeConfig[axe.etat].dot}`} />
              {axe.label}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs text-slate-500">{formatMontantXOF(projet.budgetTotal)}</span>
          <HealthBadge score={projet.scoreSante} size="sm" />
        </div>
      </Card>
    </Link>
  )
}
