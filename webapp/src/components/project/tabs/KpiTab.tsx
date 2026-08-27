import type { Projet } from '../../../types'
import { Card } from '../../ui/Card'
import { ProgressBar } from '../../ui/ProgressBar'
import { EmptyState } from '../../ui/EmptyState'
import { indicateurConfig } from '../../../lib/health'
import { Target } from 'lucide-react'

export function KpiTab({ projet }: { projet: Projet }) {
  if (projet.indicateurs.length === 0) {
    return (
      <EmptyState
        icon={Target}
        title="Aucun indicateur renseigné"
        description="Ajoutez des résultats et indicateurs pour suivre la performance de ce projet."
      />
    )
  }

  return (
    <Card className="overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Résultat</th>
            <th className="px-4 py-3">Indicateur</th>
            <th className="px-4 py-3">Baseline → Cible</th>
            <th className="px-4 py-3">Réalisé</th>
            <th className="px-4 py-3">Progression</th>
            <th className="px-4 py-3">Responsable</th>
            <th className="px-4 py-3">Statut</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {projet.indicateurs.map((k) => {
            const cfg = indicateurConfig[k.etat]
            const pct = k.cible ? Math.min(100, (k.realise / k.cible) * 100) : 0
            return (
              <tr key={k.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-500">{k.resultat}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{k.nom}</td>
                <td className="px-4 py-3 text-slate-600">
                  {k.baseline} → {k.cible} {k.unite}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-800">
                  {k.realise} {k.unite}
                </td>
                <td className="px-4 py-3 w-40">
                  <ProgressBar value={pct} tone="blue" size="sm" />
                </td>
                <td className="px-4 py-3 text-slate-500">{k.responsable}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold ${cfg.text}`}>
                    {cfg.icon} {cfg.label}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </Card>
  )
}
