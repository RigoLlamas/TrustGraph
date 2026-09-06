export type DetectionState = 'IDLE' | 'SCANNING' | 'SHORT_CIRCUIT' | 'BLOCKED';

export type ActiveView = 'dashboard' | 'analysis' | 'parameters' | 'report';

export interface Applicant {
  id: string;
  applicantId: string;
  name: string;
  role: string;
  amount: number;
  currency: string;
  status: 'En Cola' | 'Prioridad Alta' | 'En Revisión' | 'Bloqueado';
  riskCategory: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
  isDemo: boolean;
  notes: string;
}

export interface OpenFinanceMetrics {
  gigScore: number;
  scoreStatus: string;
  averageIncome: number;
  averageExpenses: number;
  volatilityRate: number; // percentage, e.g. 11.8
  incomeSourcesCount: number;
  paymentStabilityRate: number; // e.g. 98.7
  debtToIncomeRatio: number; // e.g. 24%
  declaredPlatforms: string[];
}

export interface NetworkNode {
  id: number;
  label: string;
  tokenHash: string; // Tokenización criptográfica irreversible (Módulo Trust-Import)
  role: 'target' | 'bridge' | 'unverified_source' | 'legitimate_platform';
  institution: string;
  flowAmount: number;
  isSuspicious: boolean;
}

export interface NetworkEdge {
  id: string;
  from: number;
  to: number;
  amount: number;
  currency: string;
  speed: string; // e.g. "< 2 horas"
  isAnomaly: boolean;
}

export interface AMLParameters {
  fanInSensitivity: number; // 1 - 100
  graphDepthHops: number; // 1, 2, 3
  autoShortCircuit: boolean;
  temporalThresholdHours: number;
}

export interface IncidentReportData {
  incidentId: string;
  timestamp: string;
  applicantId: string;
  applicantName: string;
  initialScore: number;
  verdict: 'BLOQUEADO' | 'RECHAZADO' | 'EN_OBSERVACION';
  patternDetected: string;
  compromisedNodesCount: number;
  bridgeAccounts: string[];
  unverifiedSources: string[];
  totalDivertedVolume: number;
  legalNotice: string;
}
