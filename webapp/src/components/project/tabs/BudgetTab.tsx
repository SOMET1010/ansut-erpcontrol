import type { Projet } from '../../../types'
import { Card } from '../../ui/Card'
import { formatMontantXOF, formatPct } from '../../../lib/format'

export function BudgetTab({ projet }: { projet: Projet }) {
  const capex = projet.budgetLignes.filter((l) => l.nature === 'CAPEX').reduce((s, l) => s + l.prevision, 0)
  const opex = projet.budgetLignes.filter((l) => l.nature === 'OPEX').reduce((s, l) => s + l.prevision, 0)
  const engage = projet.budgetLignes.reduce((s, l) => s + l.engage, 0)
  const realise = projet.budgetLignes.reduce((s, l) => s + l.realise, 0)
  const disponible = projet.budgetTotal - engage

  const synthese = [
    { label: 'Budget total', value: projet.budgetTotal },
    { label: 'CAPEX', value: capex },
    { label: 'OPEX', value: opex },
    { label: 'Engagé', value: engage },
    { label: 'Consommé', value: realise },
    { label: 'Disponible', value: disponible },
  ]

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {synthese.map((item) => (
          <Card key={item.label} className="p-4">
            <div className="text-xs text-slate-500">{item.label}</div>
            <div className="text-base font-bold text-slate-900">{formatMontantXOF(item.value)}</div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Activité</th>
              <th className="px-4 py-3">Nature</th>
              <th className="px-4 py-3 text-right">Prévision</th>
              <th className="px-4 py-3 text-right">Engagé</th>
              <th className="px-4 py-3 text-right">Réalisé</th>
              <th className="px-4 py-3 text-right">Écart</th>
              <th className="px-4 py-3 text-right">%</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projet.budgetLignes.map((l) => {
              const ecart = l.prevision - l.realise
              const pct = l.prevision ? (l.realise / l.prevision) * 100 : 0
              return (
                <tr key={l.activite} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-800">{l.activite}</td>
                  <td className="px-4 py-3 text-slate-500">{l.nature}</td>
                  <td className="px-4 py-3 text-right">{formatMontantXOF(l.prevision)}</td>
                  <td className="px-4 py-3 text-right">{formatMontantXOF(l.engage)}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-800">
                    {formatMontantXOF(l.realise)}
                  </td>
                  <td className={`px-4 py-3 text-right ${ecart < 0 ? 'text-status-danger' : 'text-slate-500'}`}>
                    {formatMontantXOF(ecart)}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-500">{formatPct(pct)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
