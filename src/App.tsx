import React, { useState } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { LoginScreen } from './components/login/LoginScreen';
import { RequestInboxTable } from './components/dashboard/RequestInboxTable';
import { SummaryMetrics } from './components/dashboard/SummaryMetrics';
import { AnalysisSplitView } from './components/analysis/AnalysisSplitView';
import { AMLIncidentReport } from './components/report/AMLIncidentReport';
import { AMLParameters } from './components/aml/AMLParameters';
import { TrustImportModal } from './components/trust_import/TrustImportModal';

import syntheticData from './data/synthetic_transactions.json';
import { 
  ActiveView, 
  DetectionState, 
  Applicant, 
  AMLParameters as AMLParametersType 
} from './types';

export const App: React.FC = () => {
  // Session State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('analista.riesgo@banco.com');

  // Navigation State
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [trustImportOpen, setTrustImportOpen] = useState(false);

  // Dual Engine State
  const [applicants, setApplicants] = useState<Applicant[]>(
    syntheticData.applicants as Applicant[]
  );
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant>(
    (syntheticData.applicants.find((a) => a.isDemo) || syntheticData.applicants[0]) as Applicant
  );
  const [detectionState, setDetectionState] = useState<DetectionState>('IDLE');
  const [hasAuditedDemo, setHasAuditedDemo] = useState(false);

  // AML Parameters State
  const [parameters, setParameters] = useState<AMLParametersType>(
    syntheticData.defaultAMLParameters as AMLParametersType
  );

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
  };

  const handleSelectApplicant = (applicant: Applicant) => {
    setSelectedApplicant(applicant);
    setActiveView('analysis');
  };

  const handleScanNetwork = () => {
    setDetectionState('SCANNING');
    setHasAuditedDemo(true);

    // Simulate topological scanning latency (1.4 seconds)
    setTimeout(() => {
      // Short-Circuit Execution!
      setDetectionState('SHORT_CIRCUIT');

      // Update applicant list status in the inbox
      setApplicants((prev) =>
        prev.map((app) =>
          app.isDemo
            ? { ...app, status: 'Bloqueado', riskCategory: 'Crítico' }
            : app
        )
      );
    }, 1400);
  };

  const handleBlockCredit = () => {
    setDetectionState('BLOCKED');
    setActiveView('report');
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-slate-100 flex flex-col font-sans selection:bg-[#00e599]/30 selection:text-[#00e599]">
      {/* Top Header */}
      <Header
        detectionState={detectionState}
        onOpenTrustImport={() => setTrustImportOpen(true)}
        onLogout={handleLogout}
        userEmail={userEmail}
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
        <main className="flex-1 overflow-y-auto p-6 relative">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#00e599]/5 blur-[120px] pointer-events-none" />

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

            {activeView === 'analysis' && (
              <AnalysisSplitView
                applicant={selectedApplicant}
                metrics={syntheticData.demoUserOpenFinance}
                nodes={syntheticData.demoUserNetwork.nodes as any}
                edges={syntheticData.demoUserNetwork.edges as any}
                detectionState={detectionState}
                onBack={() => setActiveView('dashboard')}
                onScanNetwork={handleScanNetwork}
                onBlockCredit={handleBlockCredit}
              />
            )}

            {activeView === 'parameters' && (
              <AMLParameters
                parameters={parameters}
                onUpdateParameters={setParameters}
              />
            )}

            {activeView === 'report' && (
              <AMLIncidentReport
                onBackToDashboard={() => setActiveView('dashboard')}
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
