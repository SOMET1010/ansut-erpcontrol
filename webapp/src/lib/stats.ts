import type { Projet } from '../types'
import { scoreToNiveau } from './health'

const PREPARATION = new Set(['Brouillon', 'Cadrage', 'À valider', 'Validé', 'En lancement'])
const TERMINES = new Set(['En exploitation', 'Clôturé'])

export function computePortfolioStats(projets: Projet[]) {
  const total = projets.length
  const enPreparation = projets.filter((p) => PREPARATION.has(p.statut)).length
  const enExecution = projets.filter((p) => p.statut === 'En exécution').length
  const termines = projets.filter((p) => TERMINES.has(p.statut)).length
  const critiques = projets.filter((p) => scoreToNiveau(p.scoreSante) === 'critique').length
  const aRisque = projets.filter((p) => p.niveauRisque === 'eleve').length

  const budgetGlobal = projets.reduce((sum, p) => sum + p.budgetTotal, 0)
  const budgetConsomme = projets.reduce((sum, p) => sum + p.budgetConsomme, 0)
  const budgetEngage = projets.reduce(
    (sum, p) => sum + p.budgetLignes.reduce((s, l) => s + l.engage, 0),
    0,
  )

  const tauxFinancier = budgetGlobal ? (budgetConsomme / budgetGlobal) * 100 : 0
  const tauxPhysique = total ? projets.reduce((sum, p) => sum + p.progression, 0) / total : 0

  const kpiAtteints = projets.reduce((sum, p) => sum + p.kpiAtteints, 0)
  const kpiTotal = projets.reduce((sum, p) => sum + p.kpiTotal, 0)
  const kpiRetard = kpiTotal - kpiAtteints

  return {
    total,
    enPreparation,
    enExecution,
    termines,
    critiques,
    aRisque,
    budgetGlobal,
    budgetEngage,
    budgetConsomme,
    tauxFinancier,
    tauxPhysique,
    kpiAtteints,
    kpiRetard,
  }
}
