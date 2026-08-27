import { projets } from '../data/mockData'
import { ProjetCard } from '../components/cockpit/ProjetCard'

export function Portefeuille() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Portefeuille de projets</h1>
        <p className="text-sm text-slate-500">{projets.length} projets suivis dans le portefeuille ANSUT.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projets.map((projet) => (
          <ProjetCard key={projet.id} projet={projet} />
        ))}
      </div>
    </div>
  )
}
