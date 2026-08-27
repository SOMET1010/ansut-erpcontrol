import type { Projet } from '../../../types'
import { Card } from '../../ui/Card'

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</div>
      <div className="mt-1 text-sm text-slate-800">{value}</div>
    </div>
  )
}

export function CadrageTab({ projet }: { projet: Projet }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card className="space-y-4 p-5">
        <h3 className="text-sm font-semibold text-slate-700">Identification</h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Pilier stratégique" value={projet.pilier} />
          <Field label="Programme" value={projet.programme} />
          <Field label="Sponsor" value={projet.sponsor} />
          <Field label="Direction porteuse" value={projet.direction} />
          <Field label="Chef de projet" value={projet.chefProjet} />
          <Field label="Statut" value={projet.statut} />
          <Field label="Périmètre géographique" value={projet.perimetreGeographique} />
          <Field label="Bénéficiaires" value={projet.beneficiaires} />
        </div>
      </Card>

      <Card className="space-y-4 p-5">
        <h3 className="text-sm font-semibold text-slate-700">Cadrage</h3>
        <Field label="Problématique" value={projet.problematique} />
        <Field label="Objectif général" value={projet.objectifGeneral} />
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Objectifs spécifiques</div>
          <ul className="mt-1 list-inside list-disc space-y-1 text-sm text-slate-800">
            {projet.objectifsSpecifiques.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  )
}
