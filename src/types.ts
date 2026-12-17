export type QuestionId = 'q1_residue' | 'q2_ligneous' | 'q3_volume';

export type AnswerValue = 'yes' | 'no' | 'tier_a' | 'tier_b' | 'tier_c' | null;

export interface DecisionAnswers {
  q1_residue: 'yes' | 'no' | null;
  q2_ligneous: 'yes' | 'no' | null;
  q3_volume: 'tier_a' | 'tier_b' | 'tier_c' | 'yes' | 'no' | null;
}

export type StepId = 
  | 'intro'
  | 'q1_residue'
  | 'q2_ligneous'
  | 'q3_volume'
  | 'final_results';

export interface StepInfo {
  id: StepId;
  stepNumber: number; // 1 to 5
  totalSteps: number; // 5
  title: string;
  shortLabel: string;
  category: 'intro' | 'question' | 'recommendation' | 'analysis' | 'results';
}

export interface ParameterInfo {
  id: string;
  name: string;
  symbol: string;
  canBeImproved: boolean;
  category: 'Chemical' | 'Physical' | 'Surface' | 'Nutritional';
  shortSummary: string;
  detailedExplanation: string;
  primaryFactor: string; // What governs it if not post-treatment
  postTreatmentMethods: string[]; // How post-treatment acts if it can be improved
  unit: string;
  typicalRange: string;
  impactScore: number; // 1 to 10 scale for chart
}

export interface PostTreatmentOption {
  id: string;
  title: string;
  description: string;
  targetParameters: string[];
  equipmentNeeded: string;
  iconName: string;
}

export interface EquipmentComponent {
  title: string;
  role: string;
  desc: string;
  iconName: string;
}

export interface ProducerFacility {
  id: string;
  name: string;
  region: string;
  country: string;
  technology: string;
  capacity: string;
  lat: number;
  lng: number;
  feedstock: string;
  certifications: string[];
  contactEmail: string;
}
