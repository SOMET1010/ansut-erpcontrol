import type { Projet } from '../../../types'
import { Card } from '../../ui/Card'
import { ProgressBar } from '../../ui/ProgressBar'
import { Badge } from '../../ui/Badge'

const statutLabel = {
  termine: { text: 'Terminé', tone: 'success' as const },
  en_cours: { text: 'En cours', tone: 'orange' as const },
  a_venir: { text: 'À venir', tone: 'neutral' as const },
  retard: { text: 'En retard', tone: 'danger' as const },
}

export function PlanningTab({ projet }: { projet: Projet }) {
  return (
    <Card className="p-5">
      <h3 className="mb-4 text-sm font-semibold text-slate-700">Activités &amp; jalons</h3>
      <div className="space-y-4">
        {projet.jalons.map((jalon, idx) => {
          const cfg = statutLabel[jalon.statut]
          return (
            <div key={jalon.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="h-3 w-3 rounded-full border-2 border-ansut-blue bg-white" />
                {idx < projet.jalons.length - 1 && <div className="w-px flex-1 bg-slate-200" />}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-slate-800">{jalon.intitule}</div>
                    <div className="text-xs text-slate-500">{jalon.activite}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Échéance {jalon.dateFin}</span>
                    <Badge tone={cfg.tone}>{cfg.text}</Badge>
                  </div>
                </div>
                <div className="mt-2 max-w-sm">
                  <ProgressBar value={jalon.progression} tone="blue" size="sm" showLabel />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
