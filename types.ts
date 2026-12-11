export interface CategoryItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  illustrationKey:
    | 'computadores'
    | 'redes-internet'
    | 'impressoras'
    | 'telemoveis'
    | 'sistemas-operativos'
    | 'programas-aplicacoes';
}

export interface ProblemStep {
  stepNumber: number;
  title: string;
  whereToClick: string;
  whatToLookFor: string;
  whatToSelect: string;
  nextAction: string;
  expectedResult: string;
}

export interface OfficialSource {
  name: string;
  url: string;
}

export interface ProblemItem {
  id: string;
  slug: string;
  categoryId: string;
  categoryName: string;
  title: string;
  shortDescription: string;
  description: string;
  illustrationKey: string;
  causes: string[];
  symptoms: string[];
  recommendedSolutions: string[];
  steps: ProblemStep[];
  safetyWarnings: string[];
  difficulty: 'Fácil' | 'Médio' | 'Avançado';
  estimatedTime: string;
  appliesTo: string;
  verifiedDate: string;
  sources: OfficialSource[];
  keywords: string[];
  relatedIds: string[];
  isFrequent?: boolean;
}

export interface PremiumGuide {
  id: string;
  slug: string;
  title: string;
  topic: string;
  shortDescription: string;
  description: string;
  difficulty: 'Intermédio' | 'Avançado';
  estimatedTime: string;
  appliesTo: string;
  verifiedDate: string;
  prerequisites: string[];
  diagnosticChecklist: string[];
  steps: ProblemStep[];
  safetyWarnings: string[];
  sources: OfficialSource[];
}

export interface TechnicianListing {
  id: string;
  name: string;
  specialty: string;
  description: string;
  contact: string;
  location?: string;
}

export interface HistoryEntry {
  problemId: string;
  viewedAt: string;
}

export type FeedbackVote = 'helpful' | 'not_helpful';

export interface UserPreferences {
  textSize: 'normal' | 'large';
}
