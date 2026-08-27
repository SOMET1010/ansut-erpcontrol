import { Sparkles, CheckCircle2, Circle, CircleDot } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Projet } from '../../../types'
import { Card } from '../../ui/Card'
import { ProgressBar } from '../../ui/ProgressBar'
import { RiskHeatmap } from '../RiskHeatmap'
import { formatPct } from '../../../lib/format'

const jalonIcon = {
  termine: CheckCircle2,
  en_cours: CircleDot,
  a_venir: Circle,
  retard: CircleDot,
}

const jalonColor = {
  termine: 'text-status-success',
  en_cours: 'text-ansut-orange',
  a_venir: 'text-slate-300',
  retard: 'text-status-danger',
}

export function Vue360Tab({ projet }: { projet: Projet }) {
  const decorrelation = projet.progression - projet.avancementFinancier

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">Progression</h3>
          <ProgressBar value={projet.progression} tone="blue" showLabel />

          <h3 className="mb-3 mt-6 text-sm font-semibold text-slate-700">Jalons prochains</h3>
          <ul className="space-y-3">
            {projet.jalons.map((jalon) => {
              const Icon = jalonIcon[jalon.statut]
              return (
                <li key={jalon.id} className="flex items-center gap-3">
                  <Icon size={18} className={jalonColor[jalon.statut]} />
                  <span className="flex-1 text-sm text-slate-700">{jalon.intitule}</span>
                  <span className="w-14 text-right text-sm font-semibold text-slate-500">
                    {formatPct(jalon.progression)}
                  </span>
                </li>
              )
            })}
          </ul>
        </Card>

        <Card className="flex flex-col gap-3 border-ansut-orange/30 bg-gradient-to-b from-orange-50 to-white p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-ansut-orange">
            <Sparkles size={16} />
            Analyse IA
          </h3>
          <p className="text-xs text-slate-500">
            {projet.risques.length} point{projet.risques.length > 1 ? 's' : ''} requièrent votre attention.
          </p>
          <ul className="space-y-2 text-sm">
            {projet.risques.slice(0, 3).map((risque) => (
              <li key={risque.id} className="flex items-start gap-2 rounded-lg bg-white/70 p-2">
                <span>{risque.probabilite * risque.impact >= 12 ? '🔴' : '🟠'}</span>
                <span className="text-slate-700">{risque.risque}</span>
              </li>
            ))}
            {Math.abs(decorrelation) >= 15 && (
              <li className="flex items-start gap-2 rounded-lg bg-white/70 p-2">
                <span>⚠️</span>
                <span className="text-slate-700">
                  Décorrélation importante : l'avancement {decorrelation < 0 ? 'financier progresse plus vite que le physique' : 'physique dépasse le financier'}.
                </span>
              </li>
            )}
          </ul>
          <button
            type="button"
            className="mt-auto self-start text-xs font-semibold text-ansut-orange hover:underline"
          >
            Voir analyse →
          </button>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-5">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">Budget vs avancement</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={[{ name: projet.code, Physique: projet.progression, Financier: projet.avancementFinancier }]}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} unit="%" />
              <Tooltip formatter={(v) => `${v} %`} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Physique" fill="#005CAA" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Financier" fill="#F47920" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">KPI</h3>
          {projet.indicateurs.length === 0 ? (
            <p className="text-sm text-slate-400">Aucun indicateur renseigné.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                layout="vertical"
                data={projet.indicateurs.map((k) => ({
                  name: k.nom,
                  Réalisé: k.realise,
                  Cible: k.cible,
                }))}
                margin={{ left: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="Réalisé" fill="#005CAA" radius={[0, 4, 4, 0]} />
                <Bar dataKey="Cible" fill="#CBD5E1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">Principaux risques</h3>
          <RiskHeatmap risques={projet.risques} />
        </Card>
      </div>
    </div>
  )
}
