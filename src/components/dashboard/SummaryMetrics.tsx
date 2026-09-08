import React from 'react';
import { Layers, ShieldAlert, DollarSign, Zap } from 'lucide-react';
import { DetectionState } from '../../types';

interface SummaryMetricsProps {
  detectionState: DetectionState;
}

export const SummaryMetrics: React.FC<SummaryMetricsProps> = ({ detectionState }) => {
  const isAlarm = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Metric 1: Audit Queue */}
      <div className="p-5 bg-[#0f172a] border border-slate-800 rounded-2xl hover:border-slate-700/80 transition-all shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono-data text-slate-400 tracking-wider">COLA DE AUDITORÍA</span>
          <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400">
            <Layers className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-bold text-white tracking-tight">4 Solicitudes</div>
        <div className="text-[11px] text-slate-400 mt-1">
          1 con patrón atípico en análisis
        </div>
      </div>

      {/* Metric 2: Threats Detected */}
      <div className={`p-5 bg-[#0f172a] border rounded-2xl transition-all shadow-sm ${
        isAlarm ? 'border-red-500/50 bg-red-950/20 alert-pulse' : 'border-slate-800 hover:border-slate-700/80'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono-data text-slate-400 tracking-wider">AMENAZAS DETECTADAS</span>
          <div className={`p-2 rounded-xl border ${
            isAlarm ? 'bg-red-500/20 border-red-500/40 text-red-400' : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
          }`}>
            <ShieldAlert className={`w-4 h-4 ${isAlarm ? 'text-red-400 animate-bounce' : 'text-amber-400'}`} />
          </div>
        </div>
        <div className={`text-2xl font-bold tracking-tight ${isAlarm ? 'text-red-400' : 'text-amber-400'}`}>
          {isAlarm ? '1 BLOQUEADA (FAN-IN)' : '1 SOSPECHA CRÍTICA'}
        </div>
        <div className="text-[11px] text-slate-400 mt-1">
          {isAlarm ? 'Cortocircuito de crédito ejecutado' : 'Requiere escaneo topológico'}
        </div>
      </div>

      {/* Metric 3: Volume Evaluated */}
      <div className="p-5 bg-[#0f172a] border border-slate-800 rounded-2xl hover:border-slate-700/80 transition-all shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono-data text-slate-400 tracking-wider">VOLUMEN EVALUADO</span>
          <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-bold text-white tracking-tight">$252,000 MXN</div>
        <div className="text-[11px] text-slate-400 mt-1">
          En microcréditos para Gig Economy
        </div>
      </div>

      {/* Metric 4: Latency */}
      <div className="p-5 bg-[#0f172a] border border-slate-800 rounded-2xl hover:border-slate-700/80 transition-all shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono-data text-slate-400 tracking-wider">LATENCIA CORTE DE RIESGO</span>
          <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-bold text-blue-400 font-mono-data tracking-tight">1.2 seg</div>
        <div className="text-[11px] text-slate-400 mt-1">
          Prevención de error humano en analista
        </div>
      </div>
    </div>
  );
};
