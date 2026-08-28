import { ChartPie, LayoutGrid } from 'lucide-react'
import { projets } from '../data/mockData'
import { computePortfolioStats } from '../lib/stats'
import { KpiBand } from '../components/cockpit/KpiBand'
import { ProjetCard } from '../components/cockpit/ProjetCard'

export function Cockpit() {
  const stats = computePortfolioStats(projets)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Cockpit Exécutif</h1>
        <p className="text-sm text-slate-500">
          Vue consolidée du portefeuille de projets ANSUT — pilotage stratégique et opérationnel.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <ChartPie size={16} className="text-ansut-orange" />
          Indicateurs clés
        </h2>
        <KpiBand stats={stats} />
      </section>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <LayoutGrid size={16} className="text-ansut-orange" />
          Vue portefeuille
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projets.map((projet) => (
            <ProjetCard key={projet.id} projet={projet} />
          ))}
        </div>
      </section>
    </div>
  )
}
