export type StatutProjet =
  | 'Brouillon'
  | 'Cadrage'
  | 'À valider'
  | 'Validé'
  | 'En lancement'
  | 'En exécution'
  | 'Suspendu'
  | 'À réceptionner'
  | 'En exploitation'
  | 'Clôturé'
  | 'Abandonné'

export type NiveauSante = 'maitrise' | 'surveillance' | 'critique'

export type EtatIndicateur = 'atteint' | 'surveillance' | 'retard' | 'non_renseigne'

export interface AxeSante {
  label: string
  etat: NiveauSante
}

export interface Jalon {
  id: string
  intitule: string
  activite: string
  dateFin: string
  progression: number
  statut: 'termine' | 'en_cours' | 'a_venir' | 'retard'
}

export interface Indicateur {
  id: string
  resultat: string
  nom: string
  unite: string
  baseline: number
  cible: number
  realise: number
  responsable: string
  derniereMaj: string
  etat: EtatIndicateur
}

export interface LigneBudget {
  activite: string
  nature: 'CAPEX' | 'OPEX'
  prevision: number
  engage: number
  realise: number
}

export interface Risque {
  id: string
  risque: string
  categorie: string
  probabilite: 1 | 2 | 3 | 4 | 5
  impact: 1 | 2 | 3 | 4 | 5
  proprietaire: string
  mitigation: string
  statut: 'ouvert' | 'sous_controle' | 'clos'
}

export interface Projet {
  id: string
  code: string
  nom: string
  programme: string
  pilier: string
  direction: string
  sponsor: string
  chefProjet: string
  statut: StatutProjet
  progression: number
  budgetTotal: number
  budgetConsomme: number
  prochainJalon: string
  prochaineEcheanceJours: number
  scoreSante: number
  axesSante: AxeSante[]
  niveauRisque: 'faible' | 'moyen' | 'eleve'
  kpiAtteints: number
  kpiTotal: number
  problematique: string
  objectifGeneral: string
  objectifsSpecifiques: string[]
  beneficiaires: string
  perimetreGeographique: string
  jalons: Jalon[]
  indicateurs: Indicateur[]
  budgetLignes: LigneBudget[]
  risques: Risque[]
  avancementFinancier: number
}
