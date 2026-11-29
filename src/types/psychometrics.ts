export type LibraryType = 'self_knowledge' | 'professional';

export type CategoryId =
  | '01_identidade'
  | '02_potencial'
  | '03_motivacao'
  | '04_cognicao'
  | '05_autoimagem'
  | '06_relacionamentos'
  | '07_profissional';

export type InstrumentStatus =
  | 'approved'
  | 'conditional_non_commercial'
  | 'pending_license'
  | 'pending_validation'
  | 'insufficient_material'
  | 'future_reference';

export type ChartType =
  | 'oejts_bipolar'
  | 'via_ranking'
  | 'bis_bas_bars'
  | 'scale_gauge'
  | 'severity_bar'
  | 'dass_subscales'
  | 'pcl5_clusters'
  | 'phq4_dual'
  | 'count_threshold'
  | 'catalog_preview';

export interface MethodologicalDossier {
  fullName: string;
  originalAuthor: string;
  bibliographicReference: string;
  versionUsed: string;
  questionCount: number;
  evaluatedDimensions: string[];
  responseScale: string;
  scoringMethod: string;
  reverseItemsHandling: string;
  interpretationCriteria: string;
  reliabilityAndValidity: string;
  brazilianAdaptationStatus: string;
  usageRightsStatus: string;
  mandatoryAttribution?: string;
}

export interface OptionDefinition {
  value: number;
  label: string;
}

export interface QuestionDefinition {
  id: string;
  order: number;
  text: string;
  leftTrait?: string;
  rightTrait?: string;
  oejtsDimension?: 'EI' | 'SN' | 'FT' | 'JP';
  reverseScored?: boolean;
  optional?: boolean;
  isGate?: boolean;
  options?: OptionDefinition[];
  dimensionId?: string;
}

export interface BandDefinition {
  id: string;
  min: number;
  max: number;
  label: string;
  tone: 'neutral' | 'positive' | 'caution' | 'alert';
}

export interface DimensionDefinition {
  id: string;
  name: string;
  shortName: string;
  minScore: number;
  maxScore: number;
  questionIds: string[];
  multiplier?: number;
  bands?: BandDefinition[];
  description: string;
}

export interface ActiveQuestionnaireConfig {
  instructions: string;
  timeframe: string;
  defaultOptions: OptionDefinition[];
  questions: QuestionDefinition[];
  dimensions: DimensionDefinition[];
  scoringMode:
    | 'oejts12'
    | 'via24'
    | 'subscales'
    | 'sum'
    | 'asrs6'
    | 'pc_ptsd_5'
    | 'pcl5';
  missingPolicy: {
    strategy: 'require-complete' | 'prorate' | 'ignore';
    minAnswered?: number;
  };
  sentinelItem?: {
    questionId: string;
    minValue: number;
    warningTitle: string;
    warningBody: string;
  };
  overallBands?: BandDefinition[];
}

export interface InstrumentCatalogEntry {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  purpose: string;
  targetAudience: string;
  library: LibraryType;
  category: CategoryId;
  categoryLabel: string;
  status: InstrumentStatus;
  statusLabel: string;
  statusReason: string;
  sourceRepository: string;
  estimatedMinutes: number;
  chartType: ChartType;
  chartTitle: string;
  chartDescription: string;
  professionalWarnings?: string[];
  referralGuidance?: string;
  dossier: MethodologicalDossier;
  activeConfig?: ActiveQuestionnaireConfig;
}

export interface ComputedDimensionScore {
  dimensionId: string;
  name: string;
  shortName: string;
  rawScore: number;
  score: number;
  minScore: number;
  maxScore: number;
  percentage: number;
  bandLabel?: string;
  bandTone?: 'neutral' | 'positive' | 'caution' | 'alert';
  extra?: {
    leftPole?: string;
    rightPole?: string;
    leftPct?: number;
    rightPct?: number;
    clarity?: 'Clara' | 'Moderada' | 'Equilibrada';
    clusterPositiveCount?: number;
    rank?: number;
  };
}

export interface PracticalContextItem {
  domain:
    | 'Vida pessoal'
    | 'Relacionamentos'
    | 'Trabalho'
    | 'Tomada de decisões'
    | 'Aprendizagem'
    | 'Forma de lidar com desafios';
  text: string;
}

export interface PersonalizedReport8Sections {
  headlineResult: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  whatItMeans: string;
  mainCharacteristics: string[];
  strengths: string[];
  attentionPoints: string[];
  practicalAppearances: PracticalContextItem[];
  howToDevelop: string[];
  finalSummary: string;
  sentinelAlerts: Array<{
    title: string;
    message: string;
  }>;
  professionalDisclaimer?: string;
  referralNote?: string;
  methodologyFooter: string;
}

export interface AssessmentSessionRecord {
  sessionId: string;
  instrumentId: string;
  instrumentCode: string;
  instrumentTitle: string;
  library: LibraryType;
  respondentName: string;
  professionalContext?: {
    professionalName: string;
    registryId: string;
  };
  createdAt: string;
  answers: Record<string, number>;
  overallScore?: number;
  overallLabel?: string;
  oejtsType?: string;
  oejtsConsistencyNote?: string;
  dimensions: ComputedDimensionScore[];
  report: PersonalizedReport8Sections;
}

export interface ProfessionalAccessState {
  unlocked: boolean;
  professionalName: string;
  registryType: 'CRP' | 'CRM' | 'COREN' | 'CREFITO' | 'PESQUISA' | 'OUTRO';
  registryNumber: string;
  institution: string;
  acceptedTermsAt: string | null;
}
