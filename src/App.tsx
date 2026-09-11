import React, { useState, useMemo } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { LoginScreen } from './components/login/LoginScreen';
import { RequestInboxTable } from './components/dashboard/RequestInboxTable';
import { SummaryMetrics } from './components/dashboard/SummaryMetrics';
import { EvaluationHistoryPanel } from './components/dashboard/EvaluationHistoryPanel';
import { AnalysisSplitView } from './components/analysis/AnalysisSplitView';
import { AMLIncidentReport } from './components/report/AMLIncidentReport';
import { AMLParameters } from './components/aml/AMLParameters';
import { TrustImportModal } from './components/trust_import/TrustImportModal';

import syntheticData from './data/synthetic_transactions.json';
import { 
  ActiveView, 
  DetectionState, 
  Applicant, 
  AMLParameters as AMLParametersType,
  CommitteeConsensus,
  OpenFinanceMetrics,
  NetworkNode,
  NetworkEdge,
  CaseEvaluationEntry,
  EvaluationCaseScenario,
} from './types';

import {
  GigUnderwriterAgent,
  NetworkSentinelAgent,
  ZeroTrustEnclaveAgent,
  RiskArbiterAgent
} from './agents';

const caseScenarios: EvaluationCaseScenario[] = [
  {
    id: 'scenario-01',
    name: 'Caso 1 — Inclusión limpia',
    description: 'Gig worker con ingresos recurrentes y sin señales topológicas anómalas.',
    expectedVerdict: 'APPROVED',
  },
  {
    id: 'scenario-02',
    name: 'Caso 2 — Fan-In crítico',
    description: 'Múltiples fuentes no verificadas convergen en un nodo objetivo con alto riesgo AML.',
    expectedVerdict: 'SHORT_CIRCUIT_AML',
  },
  {
    id: 'scenario-03',
    name: 'Caso 3 — Smurfing',
    description: 'Depósitos fraccionados por debajo de umbrales regulatorios para intentar ocultar origen.',
    expectedVerdict: 'DENIED',
  },
  {
    id: 'scenario-04',
    name: 'Caso 4 — Revisión manual',
    description: 'Persona con flujo sólido pero con señales mixtas que requieren comité o revisión adicional.',
    expectedVerdict: 'UNDER_REVIEW',
  },
];

const seedEvaluationHistory: CaseEvaluationEntry[] = [
  {
    id: 'eval-001',
    applicantId: '#REQ-901',
    applicantName: 'Carlos Mendoza',
    scenario: 'Validación de inclusión',
    verdict: 'APPROVED',
    riskCategory: 'Bajo',
    score: 765,
    pattern: 'RED_LIMPIA',
    analyst: 'analista.riesgo@banco.com',
    timestamp: '2026-09-09T09:15:00.000Z',
    summary: 'Aprobado con un score redituable y sin señales de riesgo estructural.',
  },
  {
    id: 'eval-002',
    applicantId: '#REQ-902',
    applicantName: 'Usuario Demo (Gig Worker)',
    scenario: 'Escaneo topológico de red',
    verdict: 'SHORT_CIRCUIT_AML',
    riskCategory: 'Crítico',
    score: 780,
    pattern: 'FAN_IN_ALTA_DENSIDAD',
    analyst: 'analista.riesgo@banco.com',
    timestamp: '2026-09-09T10:05:00.000Z',
    summary: 'Se detectó convergencia de capital por cuentas puente sin KYC en menos de 24 horas.',
  },
  {
    id: 'eval-003',
    applicantId: '#REQ-903',
    applicantName: 'Sofía Alarcón',
    scenario: 'Revisión manual de ingresos internacionales',
    verdict: 'UNDER_REVIEW',
    riskCategory: 'Medio',
    score: 710,
    pattern: 'FLUJO_MIXTO',
    analyst: 'compliance@banco.com',
    timestamp: '2026-09-09T11:20:00.000Z',
    summary: 'La capacidad de pago es sólida, pero requiere validación de conversión transfronteriza.',
  },
  {
    id: 'eval-004',
    applicantId: '#REQ-904',
    applicantName: 'Fernando Ruiz',
    scenario: 'Detección de smurfing',
    verdict: 'DENIED',
    riskCategory: 'Alto',
    score: 680,
    pattern: 'PITUFEO_SMURFING',
    analyst: 'risk-office@banco.com',
    timestamp: '2026-09-09T12:45:00.000Z',
    summary: 'Se identificaron depósitos fraccionados y concentrados por corresponsales no verificados.',
  },
];

export const App: React.FC = () => {
  // Session State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('analista.riesgo@banco.com');

  // Navigation State
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [trustImportOpen, setTrustImportOpen] = useState(false);

  // Performance / Animation State
  const [animationsDisabled, setAnimationsDisabled] = useState(false);

  // Autonomous Agents Instantiation
  const underwriterAgent = useMemo(() => new GigUnderwriterAgent(), []);
  const sentinelAgent = useMemo(() => new NetworkSentinelAgent(), []);
  const zeroTrustAgent = useMemo(() => new ZeroTrustEnclaveAgent(), []);
  const arbiterAgent = useMemo(() => new RiskArbiterAgent(), []);

  // Dual Engine State
  const [applicants, setApplicants] = useState<Applicant[]>(
    syntheticData.applicants as unknown as Applicant[]
  );
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant>(
    (syntheticData.applicants.find((a) => a.isDemo) || syntheticData.applicants[0]) as unknown as Applicant
  );
  const [detectionState, setDetectionState] = useState<DetectionState>('IDLE');
  const [hasAuditedDemo, setHasAuditedDemo] = useState(false);
  const [consensus, setConsensus] = useState<CommitteeConsensus | null>(null);
  const [evaluationHistory, setEvaluationHistory] = useState<CaseEvaluationEntry[]>(seedEvaluationHistory);

  // AML Parameters State
  const [parameters, setParameters] = useState<AMLParametersType>(
    syntheticData.defaultAMLParameters as AMLParametersType
  );

  // Current Applicant Data Resolution
  const currentMetrics: OpenFinanceMetrics =
    selectedApplicant.metrics || syntheticData.demoUserOpenFinance;
  const currentNodes: NetworkNode[] =
    (selectedApplicant.network?.nodes as NetworkNode[]) ||
    (syntheticData.demoUserNetwork.nodes as unknown as NetworkNode[]);
  const currentEdges: NetworkEdge[] =
    (selectedApplicant.network?.edges as NetworkEdge[]) ||
    (syntheticData.demoUserNetwork.edges as unknown as NetworkEdge[]);

  // Handlers
  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveView('dashboard');
    setDetectionState('IDLE');
    setHasAuditedDemo(false);
    setConsensus(null);
  };

  const handleSelectApplicant = (applicant: Applicant) => {
    setSelectedApplicant(applicant);

    const metrics = applicant.metrics || syntheticData.demoUserOpenFinance;
    const nodes = (applicant.network?.nodes as NetworkNode[]) || (syntheticData.demoUserNetwork.nodes as unknown as NetworkNode[]);
    const edges = (applicant.network?.edges as NetworkEdge[]) || (syntheticData.demoUserNetwork.edges as unknown as NetworkEdge[]);

    if (applicant.status === 'Bloqueado') {
      setDetectionState('SHORT_CIRCUIT');
      const uVerdict = underwriterAgent.evaluate(applicant, metrics);
      const sVerdict = sentinelAgent.evaluate(applicant, nodes, edges, parameters);
      zeroTrustAgent.evaluate(applicant, nodes).then((zVerdict) => {
        const arbResult = arbiterAgent.arbitrate(applicant, uVerdict, sVerdict, zVerdict);
        setConsensus(arbResult);
      });
    } else if (applicant.status === 'Aprobado') {
      setDetectionState('APPROVED');
      const uVerdict = underwriterAgent.evaluate(applicant, metrics);
      const sVerdict = sentinelAgent.evaluate(applicant, nodes, edges, parameters);
      zeroTrustAgent.evaluate(applicant, nodes).then((zVerdict) => {
        const arbResult = arbiterAgent.arbitrate(applicant, uVerdict, sVerdict, zVerdict);
        setConsensus(arbResult);
      });
    } else {
      setDetectionState('IDLE');
      setConsensus(null);
    }

    setActiveView('analysis');
  };

  const handleToggleAnimations = () => {
    setAnimationsDisabled((prev) => !prev);
  };

  const handleScanNetwork = () => {
    setDetectionState('SCANNING');
    setHasAuditedDemo(true);

    const scanLatency = animationsDisabled ? 350 : 1200;
    setTimeout(async () => {
      const uVerdict = underwriterAgent.evaluate(selectedApplicant, currentMetrics);
      const sVerdict = sentinelAgent.evaluate(
        selectedApplicant,
        currentNodes,
        currentEdges,
        parameters
      );
      const zVerdict = await zeroTrustAgent.evaluate(selectedApplicant, currentNodes);

      const committeeResult = arbiterAgent.arbitrate(
        selectedApplicant,
        uVerdict,
        sVerdict,
        zVerdict
      );
      setConsensus(committeeResult);

      const nextEntry: CaseEvaluationEntry = {
        id: `eval-${Date.now()}`,
        applicantId: selectedApplicant.applicantId,
        applicantName: selectedApplicant.name,
        scenario: 'Escaneo topológico de red',
        verdict: committeeResult.shortCircuitTriggered ? 'SHORT_CIRCUIT_AML' : committeeResult.overallVerdict === 'APPROVED' ? 'APPROVED' : 'UNDER_REVIEW',
        riskCategory: committeeResult.shortCircuitTriggered ? 'Crítico' : selectedApplicant.riskCategory,
        score: uVerdict.metricsEvaluated.score,
        pattern: sVerdict.metricsEvaluated.patternType || 'RED_LIMPIA',
        analyst: userEmail,
        timestamp: new Date().toISOString(),
        summary: committeeResult.shortCircuitTriggered
          ? 'Se disparó el cortocircuito AML por detección de fan-in y concentración de capital no verificada.'
          : committeeResult.overallVerdict === 'APPROVED'
          ? 'El caso cumple los criterios de capacidad y no presenta señales de riesgo topológico.'
          : 'El caso requiere revisión adicional de riesgo y evidencia de origen del capital.',
      };

      setEvaluationHistory((prev) => [nextEntry, ...prev]);

      if (committeeResult.shortCircuitTriggered) {
        setDetectionState('SHORT_CIRCUIT');
        setApplicants((prev) =>
          prev.map((app) =>
            app.id === selectedApplicant.id
              ? { ...app, status: 'Bloqueado', riskCategory: 'Crítico' }
              : app
          )
        );
        setSelectedApplicant((prev) => ({
          ...prev,
          status: 'Bloqueado',
          riskCategory: 'Crítico',
        }));
      } else if (committeeResult.overallVerdict === 'APPROVED') {
        setDetectionState('APPROVED');
        setApplicants((prev) =>
          prev.map((app) =>
            app.id === selectedApplicant.id
              ? { ...app, status: 'Aprobado', riskCategory: 'Bajo' }
              : app
          )
        );
        setSelectedApplicant((prev) => ({
          ...prev,
          status: 'Aprobado',
          riskCategory: 'Bajo',
        }));
      } else {
        setDetectionState('IDLE');
      }
    }, scanLatency);
  };

  const handleBlockCredit = () => {
    setDetectionState('BLOCKED');
    setActiveView('report');
  };

  const handleApproveCredit = () => {
    setApplicants((prev) =>
      prev.map((app) =>
        app.id === selectedApplicant.id
          ? { ...app, status: 'Aprobado', riskCategory: 'Bajo' }
          : app
      )
    );
    setSelectedApplicant((prev) => ({
      ...prev,
      status: 'Aprobado',
      riskCategory: 'Bajo',
    }));
    setActiveView('dashboard');
  };

  const handleUpdateParameters = (newParams: AMLParametersType) => {
    setParameters(newParams);
    if (activeView === 'analysis' && consensus) {
      const uVerdict = underwriterAgent.evaluate(selectedApplicant, currentMetrics);
      const sVerdict = sentinelAgent.evaluate(
        selectedApplicant,
        currentNodes,
        currentEdges,
        newParams
      );
      zeroTrustAgent.evaluate(selectedApplicant, currentNodes).then((zVerdict) => {
        const committeeResult = arbiterAgent.arbitrate(
          selectedApplicant,
          uVerdict,
          sVerdict,
          zVerdict
        );
        setConsensus(committeeResult);
        if (committeeResult.shortCircuitTriggered) {
          setDetectionState('SHORT_CIRCUIT');
        } else if (committeeResult.overallVerdict === 'APPROVED') {
          setDetectionState('APPROVED');
        }
      });
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen bg-[#0a0f1d] text-slate-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-blue-200 ${animationsDisabled ? 'no-animations' : ''}`}>
      {/* Top Header */}
      <Header
        detectionState={detectionState}
        onOpenTrustImport={() => setTrustImportOpen(true)}
        onLogout={handleLogout}
        userEmail={userEmail}
        animationsDisabled={animationsDisabled}
        onToggleAnimations={handleToggleAnimations}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          detectionState={detectionState}
          onOpenTrustImport={() => setTrustImportOpen(true)}
          hasAuditedDemo={hasAuditedDemo}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 relative">
          {/* Ambient Corporate Blue Accent Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto">
            {activeView === 'dashboard' && (
              <div>
                <SummaryMetrics detectionState={detectionState} />
                <RequestInboxTable
                  applicants={applicants}
                  onSelectApplicant={handleSelectApplicant}
                  detectionState={detectionState}
                />
              </div>
            )}

            {activeView === 'history' && (
              <EvaluationHistoryPanel
                history={evaluationHistory}
                selectedApplicant={selectedApplicant}
                scenarios={caseScenarios}
              />
            )}

            {activeView === 'analysis' && (
              <AnalysisSplitView
                applicant={selectedApplicant}
                metrics={currentMetrics}
                nodes={currentNodes}
                edges={currentEdges}
                detectionState={detectionState}
                consensus={consensus}
                onBack={() => setActiveView('dashboard')}
                onScanNetwork={handleScanNetwork}
                onBlockCredit={handleBlockCredit}
                onApproveCredit={handleApproveCredit}
                animationsDisabled={animationsDisabled}
                onToggleAnimations={handleToggleAnimations}
              />
            )}

            {activeView === 'parameters' && (
              <AMLParameters
                parameters={parameters}
                onUpdateParameters={handleUpdateParameters}
              />
            )}

            {activeView === 'report' && (
              <AMLIncidentReport
                onBackToDashboard={() => setActiveView('dashboard')}
                applicant={selectedApplicant}
              />
            )}
          </div>
        </main>
      </div>

      {/* Trust-Import Privacy Architecture Modal */}
      <TrustImportModal
        isOpen={trustImportOpen}
        onClose={() => setTrustImportOpen(false)}
      />
    </div>
  );
};

export default App;
