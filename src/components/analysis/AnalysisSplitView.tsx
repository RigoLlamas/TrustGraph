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
}) => {
  const isAlarm = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';

  return (
    <div className="space-y-4">
      {/* Top Bar: Back button & Target Profile Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#121824] border border-[#1e2d42] p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-[#0a0e17] border border-[#1e2d42] text-slate-300 hover:text-white hover:border-[#00e599]/50 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a Solicitudes</span>
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Auditoría Dual Engine: {applicant.name}
              </h2>
              <span className="font-mono-data text-xs text-[#00e599] font-semibold">
                [{applicant.applicantId}]
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Correlación algorítmica entre capacidad de pago Open Finance vs. Escudo Topológico AML
            </p>
          </div>
        </div>

        {/* Profile Attributes badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-data">
          <div className="px-3 py-1 bg-[#0a0e17] border border-[#1e2d42] rounded-lg text-slate-300 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-[#00e599]" />
            <span>Solicitud: ${applicant.amount.toLocaleString()} {applicant.currency}</span>
          </div>

          <div className="px-3 py-1 bg-[#0a0e17] border border-[#1e2d42] rounded-lg text-slate-300 flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-slate-500" />
            <span>Token: 0x7f2a...8c1</span>
          </div>

          <div
            className={`px-3 py-1 rounded-lg border flex items-center gap-1.5 ${
              isAlarm
                ? 'bg-red-950/40 text-red-400 border-red-500/50 alert-pulse'
                : 'bg-[#00e599]/10 text-[#00e599] border-[#00e599]/30'
            }`}
          >
            {isAlarm ? (
              <>
                <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                <span>CORTOCIRCUITO ACTIVO</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-[#00e599]" />
                <span>EN ESPERA DE ESCANEO</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Split-View Grid: Left (Quantitative Score) | Right (Topological Graph) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Quantitative Credit Engine (35% on desktop) */}
        <div className="lg:col-span-4">
          <QuantitativeScoreCard
            metrics={metrics}
            detectionState={detectionState}
            onBlockCredit={onBlockCredit}
          />
        </div>

        {/* Right Column: Topological Graph Shield (65% on desktop) */}
        <div className="lg:col-span-8">
          <TopologicalGraphViewer
            nodes={nodes}
            edges={edges}
            detectionState={detectionState}
            onScanNetwork={onScanNetwork}
          />
        </div>
      </div>
    </div>
  );
};
