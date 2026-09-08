import React from 'react';
import { ArrowLeft, DollarSign, Hash, ShieldCheck, ShieldAlert } from 'lucide-react';
import { QuantitativeScoreCard } from './QuantitativeScoreCard';
import { TopologicalGraphViewer } from './TopologicalGraphViewer';
import { 
  Applicant, 
  OpenFinanceMetrics, 
  NetworkNode, 
  NetworkEdge, 
  DetectionState 
} from '../../types';

interface AnalysisSplitViewProps {
  applicant: Applicant;
  metrics: OpenFinanceMetrics;
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  detectionState: DetectionState;
  onBack: () => void;
  onScanNetwork: () => void;
  onBlockCredit: () => void;
  animationsDisabled?: boolean;
  onToggleAnimations?: () => void;
}

export const AnalysisSplitView: React.FC<AnalysisSplitViewProps> = ({
  applicant,
  metrics,
  nodes,
  edges,
  detectionState,
  onBack,
  onScanNetwork,
  onBlockCredit,
  animationsDisabled = false,
  onToggleAnimations,
}) => {
  const isAlarm = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';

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
                Auditoría Dual Engine: {applicant.name}
              </h2>
              <span className="font-mono-data text-xs text-blue-400 font-semibold">
                [{applicant.applicantId}]
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Correlación algorítmica entre capacidad crediticia Open Finance y Escudo Topológico AML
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
            <span>Token: 0x7f2a...8c1</span>
          </div>

          <div
            className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${
              isAlarm
                ? 'bg-red-950/40 text-red-400 border-red-500/50 alert-pulse font-semibold'
                : 'bg-blue-500/10 text-blue-300 border-blue-500/30 font-medium'
            }`}
          >
            {isAlarm ? (
              <>
                <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                <span>CORTOCIRCUITO ACTIVO</span>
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

      {/* Split-View Grid: Left (Quantitative Score) | Right (Topological Graph) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Quantitative Credit Engine (col-span-4) */}
        <div className="lg:col-span-4">
          <QuantitativeScoreCard
            metrics={metrics}
            detectionState={detectionState}
            onBlockCredit={onBlockCredit}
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
