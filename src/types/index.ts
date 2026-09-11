export type DetectionState = 'IDLE' | 'SCANNING' | 'SHORT_CIRCUIT' | 'APPROVED' | 'BLOCKED';

export type ActiveView = 'dashboard' | 'history' | 'analysis' | 'parameters' | 'report';

export interface Applicant {
  id: string;
  applicantId: string;
  name: string;
  role: string;
  amount: number;
  currency: string;
  status: 'En Cola' | 'Prioridad Alta' | 'En Revisión' | 'Bloqueado' | 'Aprobado';
  riskCategory: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
  isDemo: boolean;
  notes: string;
  // Per-applicant Open Finance & Network graph
  metrics?: OpenFinanceMetrics;
  network?: {
    nodes: NetworkNode[];
    edges: NetworkEdge[];
  };
  biweeklyDeposits?: number[];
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
  timestampDeltaMinutes?: number;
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
  verdict: 'BLOQUEADO' | 'RECHAZADO' | 'EN_OBSERVACION' | 'APROBADO';
  patternDetected: string;
  compromisedNodesCount: number;
  bridgeAccounts: string[];
  unverifiedSources: string[];
  totalDivertedVolume: number;
  legalNotice: string;
}

// -------------------------------------------------------------
// Differentiated Risk Agents & Topological Engine Types
// -------------------------------------------------------------

export type AgentRole = 'underwriter' | 'network_sentinel' | 'zero_trust_enclave' | 'risk_arbiter';

export interface AgentVerdict {
  agentId: string;
  agentName: string;
  agentRole: AgentRole;
  status: 'PENDING' | 'ANALYZING' | 'APPROVED' | 'FLAGGED' | 'VETO';
  confidenceScore: number; // 0 - 100
  summary: string;
  keyFindings: string[];
  metricsEvaluated: Record<string, any>;
  timestamp: string;
}

export interface CommitteeConsensus {
  overallVerdict: 'APPROVED' | 'DENIED' | 'SHORT_CIRCUIT_AML' | 'UNDER_REVIEW';
  arbiterRationale: string;
  shortCircuitTriggered: boolean;
  agentVerdicts: AgentVerdict[];
  auditHash: string;
  timestamp: string;
}

export interface TopologicalAnalysisResult {
  inDegree: number;
  capitalConcentrationRate: number; // Cr (%)
  totalInflow: number;
  bridgeInflow: number;
  minHopDurationMinutes: number;
  isFanInDetected: boolean;
  isFanOutDetected: boolean;
  isSmurfingDetected: boolean;
  criticalNodes: number[];
  criticalEdges: string[];
  threatDescription: string;
  patternType: 'FAN_IN_ALTA_DENSIDAD' | 'FAN_OUT_DISPERSION' | 'PITUFEO_SMURFING' | 'RED_LIMPIA';
}

export interface ScoreCalculationResult {
  score: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
  netIncome: number;
  volatilityRate: number;
  dtiRatio: number;
  payerDiversityScore: number;
  recommendedLimit: number;
  status: string;
}

export interface EvaluationCaseScenario {
  id: string;
  name: string;
  description: string;
  expectedVerdict: 'APPROVED' | 'DENIED' | 'UNDER_REVIEW' | 'SHORT_CIRCUIT_AML';
}

export interface CaseEvaluationEntry {
  id: string;
  applicantId: string;
  applicantName: string;
  scenario: string;
  verdict: 'APPROVED' | 'DENIED' | 'UNDER_REVIEW' | 'SHORT_CIRCUIT_AML';
  riskCategory: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
  score: number;
  pattern: string;
  analyst: string;
  timestamp: string;
  summary: string;
}
