import type { Projet } from '../../../types'
import { Card } from '../../ui/Card'
import { Badge } from '../../ui/Badge'
import { RiskHeatmap } from '../RiskHeatmap'

const statutTone = {
  ouvert: 'danger' as const,
  sous_controle: 'warning' as const,
  clos: 'success' as const,
}

const statutLabel = {
  ouvert: 'Ouvert',
  sous_controle: 'Sous contrôle',
  clos: 'Clos',
}

export function RisquesTab({ projet }: { projet: Projet }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card className="p-5 lg:col-span-2">
        <h3 className="mb-4 text-sm font-semibold text-slate-700">Registre des risques</h3>
        <div className="space-y-3">
          {projet.risques.map((r) => (
            <div key={r.id} className="rounded-lg border border-slate-100 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-medium text-slate-800">{r.risque}</div>
                <Badge tone={statutTone[r.statut]}>{statutLabel[r.statut]}</Badge>
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {r.categorie} · Propriétaire {r.proprietaire} · Criticité {r.probabilite * r.impact}/25
              </div>
              <div className="mt-2 text-sm text-slate-600">
                <span className="font-semibold text-slate-500">Mitigation : </span>
                {r.mitigation}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="mb-4 text-sm font-semibold text-slate-700">Matrice Probabilité × Impact</h3>
        <RiskHeatmap risques={projet.risques} />
      </Card>
    </div>
  )
}
