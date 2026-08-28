import clsx from 'clsx'
import type { Risque } from '../../types'

function cellTone(score: number) {
  if (score >= 15) return 'bg-status-danger text-white'
  if (score >= 8) return 'bg-status-warning text-white'
  if (score >= 4) return 'bg-yellow-200 text-slate-700'
  return 'bg-status-success/20 text-slate-700'
}

export function RiskHeatmap({ risques }: { risques: Risque[] }) {
  const impacts = [5, 4, 3, 2, 1]
  const probabilites = [1, 2, 3, 4, 5]

  return (
    <div>
      <div className="grid grid-cols-5 gap-1">
        {impacts.map((impact) =>
          probabilites.map((prob) => {
            const score = impact * prob
            const count = risques.filter((r) => r.impact === impact && r.probabilite === prob).length
            return (
              <div
                key={`${impact}-${prob}`}
                className={clsx(
                  'flex aspect-square items-center justify-center rounded text-xs font-bold',
                  cellTone(score),
                )}
                title={`Probabilité ${prob} × Impact ${impact}`}
              >
                {count > 0 ? count : ''}
              </div>
            )
          }),
        )}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
        <span>Faible probabilité</span>
        <span>Forte probabilité</span>
      </div>
    </div>
  )
}
