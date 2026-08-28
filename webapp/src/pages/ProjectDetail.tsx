import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Users, Gavel, Server, TrendingUp, FileText, History } from 'lucide-react'
import { getProjetById } from '../data/mockData'
import { ProjectHeader } from '../components/project/ProjectHeader'
import { Vue360Tab } from '../components/project/tabs/Vue360Tab'
import { CadrageTab } from '../components/project/tabs/CadrageTab'
import { KpiTab } from '../components/project/tabs/KpiTab'
import { PlanningTab } from '../components/project/tabs/PlanningTab'
import { BudgetTab } from '../components/project/tabs/BudgetTab'
import { RisquesTab } from '../components/project/tabs/RisquesTab'
import { PlaceholderTab } from '../components/project/tabs/PlaceholderTab'
import clsx from 'clsx'

const tabs = [
  { key: 'vue360', label: 'Vue 360°' },
  { key: 'cadrage', label: 'Cadrage' },
  { key: 'kpi', label: 'Résultats & KPI' },
  { key: 'planning', label: 'Planning' },
  { key: 'budget', label: 'Budget' },
  { key: 'risques', label: 'Risques' },
  { key: 'ressources', label: 'Ressources' },
  { key: 'gouvernance', label: 'Gouvernance' },
  { key: 'exploitation', label: 'Exploitation' },
  { key: 'impact', label: 'Impact' },
  { key: 'documents', label: 'Documents' },
  { key: 'journal', label: 'Journal' },
] as const

type TabKey = (typeof tabs)[number]['key']

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const [active, setActive] = useState<TabKey>('vue360')
  const projet = id ? getProjetById(id) : undefined

  if (!projet) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-sm text-slate-500">Projet introuvable.</p>
        <Link to="/portefeuille" className="mt-2 inline-block text-sm font-medium text-ansut-blue hover:underline">
          Retour au portefeuille
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <ProjectHeader projet={projet} />

      <div className="border-b border-slate-200">
        <nav className="-mb-px flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(tab.key)}
              className={clsx(
                'whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors',
                active === tab.key
                  ? 'border-ansut-blue text-ansut-blue'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div>
        {active === 'vue360' && <Vue360Tab projet={projet} />}
        {active === 'cadrage' && <CadrageTab projet={projet} />}
        {active === 'kpi' && <KpiTab projet={projet} />}
        {active === 'planning' && <PlanningTab projet={projet} />}
        {active === 'budget' && <BudgetTab projet={projet} />}
        {active === 'risques' && <RisquesTab projet={projet} />}
        {active === 'ressources' && (
          <PlaceholderTab
            icon={Users}
            title="Ressources"
            description="Équipes, capacités et allocation des ressources — module à venir (LOT 3)."
          />
        )}
        {active === 'gouvernance' && (
          <PlaceholderTab
            icon={Gavel}
            title="Gouvernance"
            description="Instances, rôles, réunions et décisions du projet — module à venir (LOT 5)."
          />
        )}
        {active === 'exploitation' && (
          <PlaceholderTab
            icon={Server}
            title="Exploitation"
            description="Modèle d'exploitation cible après mise en production — module à venir (LOT 6)."
          />
        )}
        {active === 'impact' && (
          <PlaceholderTab
            icon={TrendingUp}
            title="Impact"
            description="Suivi Output → Outcome → Impact et mesure des bénéfices — module à venir (LOT 2)."
          />
        )}
        {active === 'documents' && (
          <PlaceholderTab
            icon={FileText}
            title="Documents"
            description="Pièces justificatives, preuves et livrables liés au projet — module à venir (LOT 7)."
          />
        )}
        {active === 'journal' && (
          <PlaceholderTab
            icon={History}
            title="Journal"
            description="Historique complet et audit des modifications du projet — module à venir (LOT 7)."
          />
        )}
      </div>
    </div>
  )
}
