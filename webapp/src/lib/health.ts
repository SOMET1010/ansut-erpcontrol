import type { EtatIndicateur, NiveauSante } from '../types'

export const santeConfig: Record<NiveauSante, { label: string; dot: string; text: string; bg: string }> = {
  maitrise: { label: 'Maîtrisé', dot: 'bg-status-success', text: 'text-status-success', bg: 'bg-status-success/10' },
  surveillance: { label: 'Surveillance', dot: 'bg-status-warning', text: 'text-status-warning', bg: 'bg-status-warning/10' },
  critique: { label: 'Critique', dot: 'bg-status-danger', text: 'text-status-danger', bg: 'bg-status-danger/10' },
}

export function scoreToNiveau(score: number): NiveauSante {
  if (score >= 80) return 'maitrise'
  if (score >= 60) return 'surveillance'
  return 'critique'
}

export const indicateurConfig: Record<EtatIndicateur, { label: string; icon: string; dot: string; text: string }> = {
  atteint: { label: 'Atteint', icon: '🟢', dot: 'bg-status-success', text: 'text-status-success' },
  surveillance: { label: 'Sous surveillance', icon: '🟠', dot: 'bg-status-warning', text: 'text-status-warning' },
  retard: { label: 'En retard', icon: '🔴', dot: 'bg-status-danger', text: 'text-status-danger' },
  non_renseigne: { label: 'Non renseigné', icon: '⚪', dot: 'bg-status-neutral', text: 'text-status-neutral' },
}

export const risqueNiveauConfig = {
  faible: { label: 'Faible', text: 'text-status-success', bg: 'bg-status-success/10' },
  moyen: { label: 'Moyen', text: 'text-status-warning', bg: 'bg-status-warning/10' },
  eleve: { label: 'Élevé', text: 'text-status-danger', bg: 'bg-status-danger/10' },
} as const

export function criticite(probabilite: number, impact: number): number {
  return probabilite * impact
}
