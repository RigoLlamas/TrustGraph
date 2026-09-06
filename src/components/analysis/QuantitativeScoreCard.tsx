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
}

export const QuantitativeScoreCard: React.FC<QuantitativeScoreCardProps> = ({
  metrics,
  detectionState,
  onBlockCredit,
}) => {
  const isShortCircuit = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';

  return (
    <div className="bg-[#121824] border border-[#1e2d42] rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden transition-all duration-500">
      {/* Background alert glow on short-circuit */}
      {isShortCircuit && (
        <div className="absolute inset-0 bg-red-950/15 pointer-events-none alert-pulse" />
      )}

      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1e2d42] pb-4 mb-5">
          <div className="flex items-center gap-2">
            <Activity className={`w-4 h-4 ${isShortCircuit ? 'text-red-400' : 'text-[#00e599]'}`} />
            <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono-data">
              Motor Cuantitativo (Gig Score)
            </h3>
          </div>
          <span
            className={`px-2 py-0.5 text-[10px] font-mono-data font-semibold rounded border ${
              isShortCircuit
                ? 'bg-red-500/10 text-red-400 border-red-500/30'
                : 'bg-[#00e599]/10 text-[#00e599] border-[#00e599]/30'
            }`}
          >
            {isShortCircuit ? 'OVERRIDDEN BY TOPOLOGY' : 'OPEN FINANCE v3.1'}
          </span>
        </div>

        {/* Score Box */}
        <div
          className={`p-6 rounded-2xl border text-center transition-all duration-500 mb-6 ${
            isShortCircuit
              ? 'bg-red-950/30 border-red-500/60 shadow-neon-danger'
              : 'bg-[#00e599]/5 border-[#00e599]/30 shadow-neon-mint'
          }`}
        >
          <div className="text-[11px] font-mono-data uppercase tracking-wider text-slate-400 mb-1">
            {isShortCircuit ? 'ESTADO TRAS CORTOCIRCUITO' : 'ÍNDICE DE CONFIANZA CREDITICIA'}
          </div>

          <div
            className={`font-mono-data font-extrabold tracking-tight my-2 transition-all duration-300 ${
              isShortCircuit
                ? 'text-3xl sm:text-4xl text-red-400'
                : 'text-6xl text-[#00e599]'
            }`}
          >
            {isShortCircuit ? 'ANULADO' : metrics.gigScore}
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isShortCircuit
                ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                : 'bg-[#00e599]/15 text-[#00e599] border border-[#00e599]/40'
            }`}
          >
            {isShortCircuit ? (
              <>
                <AlertOctagon className="w-3.5 h-3.5 text-red-400" />
                <span>Cortocircuito de Seguridad AML</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00e599]" />
                <span>{metrics.scoreStatus}</span>
              </>
            )}
          </div>

          {/* Explanation if short circuited */}
          {isShortCircuit && (
            <p className="text-[11px] text-red-300/80 mt-3 font-mono-data bg-red-950/40 p-2 rounded border border-red-900/50">
              ⚠️ Jerarquía de Seguridad: El puntaje cuantitativo (780 pts) ha sido anulado inmediatamente debido a la detección de la red Fan-In.
            </p>
          )}
        </div>

        {/* Financial Metrics Rows */}
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between py-2 border-b border-[#1e2d42]">
            <span className="text-slate-400 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-slate-500" />
              Ingreso Promedio Mensual
            </span>
            <span className="font-semibold text-slate-100 font-mono-data">
              ${metrics.averageIncome.toLocaleString()} MXN
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-[#1e2d42]">
            <span className="text-slate-400 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-slate-500" />
              Gastos Operativos Promedio
            </span>
            <span className="font-semibold text-slate-100 font-mono-data">
              ${metrics.averageExpenses.toLocaleString()} MXN
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-[#1e2d42]">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Percent className="w-3.5 h-3.5 text-slate-500" />
              Volatilidad del Flujo
            </span>
            <span className="font-semibold text-[#00e599] font-mono-data">
              {metrics.volatilityRate}% (Baja)
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-[#1e2d42]">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-slate-500" />
              Plataformas Declaradas
            </span>
            <span className="font-semibold text-slate-200">
              {metrics.incomeSourcesCount} Pagadores Activos
            </span>
          </div>
        </div>

        {/* Declared platforms badges */}
        <div className="mt-4 pt-4 border-t border-[#1e2d42]">
          <div className="text-[11px] font-mono-data text-slate-400 mb-2">
            Fuentes de Nómina Abierta Verificadas:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {metrics.declaredPlatforms.map((plat) => (
              <span
                key={plat}
                className="px-2 py-0.5 rounded bg-[#0a0e17] border border-[#1e2d42] text-[10px] text-slate-300 font-mono-data"
              >
                {plat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer: Approval vs Permanent Block */}
      <div className="mt-6 pt-4 border-t border-[#1e2d42]">
        {isShortCircuit ? (
          <button
            onClick={onBlockCredit}
            className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs rounded-xl shadow-neon-danger transition-all flex items-center justify-center gap-2 cursor-pointer alert-pulse"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Emitir Bloqueo y Generar Reporte ROS</span>
          </button>
        ) : (
          <div className="p-3 bg-[#0a0e17] rounded-xl border border-[#1e2d42] flex items-center gap-3 text-xs text-slate-400">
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
