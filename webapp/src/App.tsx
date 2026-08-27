import { Route, Routes } from 'react-router-dom'
import {
  FolderKanban,
  CalendarRange,
  Target,
  Wallet,
  ShieldAlert,
  Gavel,
  FileBarChart,
  Sparkles,
  Settings,
} from 'lucide-react'
import { AppLayout } from './components/layout/AppLayout'
import { Cockpit } from './pages/Cockpit'
import { Portefeuille } from './pages/Portefeuille'
import { ProjectDetail } from './pages/ProjectDetail'
import { ComingSoon } from './pages/ComingSoon'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Cockpit />} />
        <Route path="/portefeuille" element={<Portefeuille />} />
        <Route path="/projets/:id" element={<ProjectDetail />} />
        <Route
          path="/programmes"
          element={
            <ComingSoon
              title="Programmes"
              icon={FolderKanban}
              description="Vue consolidée par programme et pilier stratégique."
            />
          }
        />
        <Route
          path="/planning"
          element={
            <ComingSoon
              title="Planning"
              icon={CalendarRange}
              description="Gantt multi-projets, dépendances et chemin critique (LOT 3)."
            />
          }
        />
        <Route
          path="/kpi-impact"
          element={
            <ComingSoon
              title="KPI & Impact"
              icon={Target}
              description="Trajectoires pluriannuelles et mesure d'impact consolidée (LOT 2)."
            />
          }
        />
        <Route
          path="/budgets"
          element={
            <ComingSoon
              title="Budgets"
              icon={Wallet}
              description="Consolidation CAPEX/OPEX multi-projets (LOT 4)."
            />
          }
        />
        <Route
          path="/risques"
          element={
            <ComingSoon
              title="Risques"
              icon={ShieldAlert}
              description="Registre des risques consolidé du portefeuille (LOT 5)."
            />
          }
        />
        <Route
          path="/decisions"
          element={
            <ComingSoon
              title="Décisions"
              icon={Gavel}
              description="Suivi des décisions COPIL et gouvernance (LOT 5)."
            />
          }
        />
        <Route
          path="/rapports"
          element={
            <ComingSoon
              title="Rapports"
              icon={FileBarChart}
              description="Rapports automatiques exportables en PDF, Word, PowerPoint (LOT 8)."
            />
          }
        />
        <Route
          path="/assistant-ia"
          element={
            <ComingSoon
              title="Assistant IA"
              icon={Sparkles}
              description="Copilote conversationnel, alertes et prévisions (LOT 9)."
            />
          }
        />
        <Route
          path="/administration"
          element={
            <ComingSoon
              title="Administration"
              icon={Settings}
              description="Paramétrage des profils, droits et pondérations du score santé."
            />
          }
        />
      </Route>
    </Routes>
  )
}

export default App
