import React from 'react';
import { 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  AlertOctagon, 
  Lock, 
  Briefcase, 
  Percent, 
  DollarSign,
  Activity
} from 'lucide-react';
import { OpenFinanceMetrics, DetectionState } from '../../types';

interface QuantitativeScoreCardProps {
  metrics: OpenFinanceMetrics;
  detectionState: DetectionState;
  onBlockCredit: () => void;
  onApproveCredit?: () => void;
}

export const QuantitativeScoreCard: React.FC<QuantitativeScoreCardProps> = ({
  metrics,
  detectionState,
  onBlockCredit,
  onApproveCredit,
}) => {
  const isShortCircuit = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';
  const isApproved = detectionState === 'APPROVED';

  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden transition-all duration-500">
      {/* Background alert glow on short-circuit */}
      {isShortCircuit && (
        <div className="absolute inset-0 bg-red-950/20 pointer-events-none alert-pulse" />
      )}

      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400">
              <Activity className={`w-4 h-4 ${isShortCircuit ? 'text-red-400' : 'text-blue-400'}`} />
            </div>
            <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono-data">
              Motor Cuantitativo (Gig Score)
            </h3>
          </div>
          <span
            className={`px-2.5 py-0.5 text-[10px] font-mono-data font-semibold rounded-md border ${
              isShortCircuit
                ? 'bg-red-500/10 text-red-400 border-red-500/30'
                : 'bg-blue-500/10 text-blue-300 border-blue-500/30'
            }`}
          >
            {isShortCircuit ? 'ANULADO POR TOPOLOGÍA' : 'OPEN FINANCE v3.1'}
          </span>
        </div>

        {/* Score Box */}
        <div
          className={`p-6 rounded-2xl border text-center transition-all duration-500 mb-6 ${
            isShortCircuit
              ? 'bg-red-950/30 border-red-500/60 shadow-neon-danger'
              : 'bg-blue-950/20 border-blue-500/30 shadow-sm'
          }`}
        >
          <div className="text-[11px] font-mono-data uppercase tracking-wider text-slate-400 mb-1">
            {isShortCircuit ? 'ESTADO TRAS CORTOCIRCUITO' : 'ÍNDICE DE CONFIANZA CREDITICIA'}
          </div>

          <div
            className={`font-mono-data font-extrabold tracking-tight my-2 transition-all duration-300 ${
              isShortCircuit
                ? 'text-3xl sm:text-4xl text-red-400'
                : 'text-6xl text-blue-400'
            }`}
          >
            {isShortCircuit ? 'ANULADO' : metrics.gigScore}
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isShortCircuit
                ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                : 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
            }`}
          >
            {isShortCircuit ? (
              <>
                <AlertOctagon className="w-3.5 h-3.5 text-red-400" />
                <span>Cortocircuito de Seguridad AML</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                <span>{metrics.scoreStatus}</span>
              </>
            )}
          </div>

          {/* Explanation if short circuited */}
          {isShortCircuit && (
            <p className="text-[11px] text-red-300/90 mt-3 font-mono-data bg-red-950/40 p-2.5 rounded-xl border border-red-900/50">
              ⚠️ Jerarquía de Seguridad: El puntaje cuantitativo (780 pts) ha sido anulado inmediatamente debido a la detección de la red Fan-In.
            </p>
          )}
        </div>

        {/* Financial Metrics Rows */}
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between py-2 border-b border-slate-800">
            <span className="text-slate-400 flex items-center gap-2">
              <DollarSign className="w-3.5 h-3.5 text-slate-500" />
              Ingreso Promedio Mensual
            </span>
            <span className="font-semibold text-slate-100 font-mono-data">
              ${metrics.averageIncome.toLocaleString()} MXN
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-slate-800">
            <span className="text-slate-400 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5 text-slate-500" />
              Gastos Operativos Promedio
            </span>
            <span className="font-semibold text-slate-100 font-mono-data">
              ${metrics.averageExpenses.toLocaleString()} MXN
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-slate-800">
            <span className="text-slate-400 flex items-center gap-2">
              <Percent className="w-3.5 h-3.5 text-slate-500" />
              Volatilidad del Flujo
            </span>
            <span className="font-semibold text-blue-400 font-mono-data">
              {metrics.volatilityRate}% (Baja)
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-slate-800">
            <span className="text-slate-400 flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-slate-500" />
              Plataformas Declaradas
            </span>
            <span className="font-semibold text-slate-200">
              {metrics.incomeSourcesCount} Pagadores Activos
            </span>
          </div>
        </div>

        {/* Declared platforms badges */}
        <div className="mt-5 pt-4 border-t border-slate-800">
          <div className="text-[11px] font-mono-data text-slate-400 mb-2">
            Fuentes de Nómina Abierta Verificadas:
          </div>
          <div className="flex flex-wrap gap-2">
            {metrics.declaredPlatforms.map((plat) => (
              <span
                key={plat}
                className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-mono-data"
              >
                {plat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer: Approval vs Permanent Block */}
      <div className="mt-6 pt-4 border-t border-slate-800">
        {isShortCircuit ? (
          <button
            onClick={onBlockCredit}
            className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer alert-pulse"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Emitir Bloqueo y Generar Reporte ROS</span>
          </button>
        ) : isApproved ? (
          <button
            onClick={onApproveCredit}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Aprobar Microcrédito (Consenso Validado)</span>
          </button>
        ) : (
          <div className="p-3.5 bg-slate-900/80 rounded-xl border border-slate-800 flex items-center gap-3 text-xs text-slate-400">
            <Lock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              La aprobación de crédito permanece en espera de la validación del Escudo Topológico.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
