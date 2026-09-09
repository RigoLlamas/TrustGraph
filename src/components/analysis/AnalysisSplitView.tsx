import React from 'react';
import { ArrowLeft, DollarSign, Hash, ShieldCheck, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { QuantitativeScoreCard } from './QuantitativeScoreCard';
import { TopologicalGraphViewer } from './TopologicalGraphViewer';
import { AgentConsensusConsole } from './AgentConsensusConsole';
import { 
  Applicant, 
  OpenFinanceMetrics, 
  NetworkNode, 
  NetworkEdge, 
  DetectionState,
  CommitteeConsensus
} from '../../types';

interface AnalysisSplitViewProps {
  applicant: Applicant;
  metrics: OpenFinanceMetrics;
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  detectionState: DetectionState;
  consensus: CommitteeConsensus | null;
  onBack: () => void;
  onScanNetwork: () => void;
  onBlockCredit: () => void;
  onApproveCredit?: () => void;
  animationsDisabled?: boolean;
  onToggleAnimations?: () => void;
}

export const AnalysisSplitView: React.FC<AnalysisSplitViewProps> = ({
  applicant,
  metrics,
  nodes,
  edges,
  detectionState,
  consensus,
  onBack,
  onScanNetwork,
  onBlockCredit,
  onApproveCredit,
  animationsDisabled = false,
  onToggleAnimations,
}) => {
  const isAlarm = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';
  const isApproved = detectionState === 'APPROVED';

  // Obtener hash del nodo objetivo
  const targetNode = nodes.find((n) => n.role === 'target') || nodes[0];
  const targetHashDisplay = targetNode ? `${targetNode.tokenHash.substring(0, 8)}...${targetNode.tokenHash.substring(targetNode.tokenHash.length - 4)}` : '0x7f2a...8c1';

  return (
    <div className="space-y-5">
      {/* Top Bar: Back button & Target Profile Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0f172a] border border-slate-800 p-5 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-xl bg-[#0a0f1d] border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 transition-colors flex items-center gap-2 text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a Solicitudes</span>
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Auditoría Multi-Agente: {applicant.name}
              </h2>
              <span className="font-mono-data text-xs text-blue-400 font-semibold">
                [{applicant.applicantId}]
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Correlación algorítmica colegiada entre Inclusión Crediticia Open Finance y Escudo Topológico AML
            </p>
          </div>
        </div>

        {/* Profile Attributes badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data">
          <div className="px-3 py-1.5 bg-[#0a0f1d] border border-slate-800 rounded-xl text-slate-300 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-blue-400" />
            <span>Solicitud: ${applicant.amount.toLocaleString()} {applicant.currency}</span>
          </div>

          <div className="px-3 py-1.5 bg-[#0a0f1d] border border-slate-800 rounded-xl text-slate-300 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-slate-500" />
            <span>Token: {targetHashDisplay}</span>
          </div>

          <div
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${
              isAlarm
                ? 'bg-red-950/40 text-red-400 border-red-500/50 alert-pulse font-semibold'
                : isApproved
                ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/50 font-semibold'
                : 'bg-blue-500/10 text-blue-300 border-blue-500/30 font-medium'
            }`}
          >
            {isAlarm ? (
              <>
                <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                <span>CORTOCIRCUITO ACTIVO</span>
              </>
            ) : isApproved ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>CRÉDITO AUTORIZADO</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>EN ESPERA DE ESCANEO</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Differentiated Risk Agents Committee Console */}
      <AgentConsensusConsole
        consensus={consensus}
        isScanning={detectionState === 'SCANNING'}
      />

      {/* Split-View Grid: Left (Quantitative Score) | Right (Topological Graph) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Quantitative Credit Engine (col-span-4) */}
        <div className="lg:col-span-4">
          <QuantitativeScoreCard
            metrics={metrics}
            detectionState={detectionState}
            onBlockCredit={onBlockCredit}
            onApproveCredit={onApproveCredit}
          />
        </div>

        {/* Right Column: Topological Graph Shield (col-span-8) */}
        <div className="lg:col-span-8">
          <TopologicalGraphViewer
            nodes={nodes}
            edges={edges}
            detectionState={detectionState}
            onScanNetwork={onScanNetwork}
            animationsDisabled={animationsDisabled}
            onToggleAnimations={onToggleAnimations}
          />
        </div>
      </div>
    </div>
  );
};
