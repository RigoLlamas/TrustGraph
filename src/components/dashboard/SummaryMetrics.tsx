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
      {/* Metric 1 */}
      <div className="p-4 bg-[#121824] border border-[#1e2d42] rounded-xl hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-mono-data">COLA DE AUDITORÍA</span>
          <Layers className="w-4 h-4 text-[#00e599]" />
        </div>
        <div className="text-2xl font-bold text-white">4 Solicitudes</div>
        <div className="text-[11px] text-slate-400 mt-1">
          1 con flagged pattern en análisis
        </div>
      </div>

      {/* Metric 2 */}
      <div className={`p-4 bg-[#121824] border rounded-xl transition-all ${
        isAlarm ? 'border-red-500/50 bg-red-950/20 shadow-neon-danger' : 'border-[#1e2d42]'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono-data text-slate-400">AMENAZAS DETECTADAS</span>
          <ShieldAlert className={`w-4 h-4 ${isAlarm ? 'text-red-400 animate-bounce' : 'text-amber-400'}`} />
        </div>
        <div className={`text-2xl font-bold ${isAlarm ? 'text-red-400' : 'text-amber-400'}`}>
          {isAlarm ? '1 BLOQUEADA (FAN-IN)' : '1 SOSPECHA CRÍTICA'}
        </div>
        <div className="text-[11px] text-slate-400 mt-1">
          {isAlarm ? 'Cortocircuito de crédito ejecutado' : 'Requiere escaneo topológico'}
        </div>
      </div>

      {/* Metric 3 */}
      <div className="p-4 bg-[#121824] border border-[#1e2d42] rounded-xl hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-mono-data">VOLUMEN EVALUADO</span>
          <DollarSign className="w-4 h-4 text-[#00e599]" />
        </div>
        <div className="text-2xl font-bold text-white">$252,000 MXN</div>
        <div className="text-[11px] text-slate-400 mt-1">
          En microcréditos para Gig Economy
        </div>
      </div>

      {/* Metric 4 */}
      <div className="p-4 bg-[#121824] border border-[#1e2d42] rounded-xl hover:border-slate-700 transition-colors">
        <div className="flex items-center justify-between text-slate-400 mb-2">
          <span className="text-xs font-mono-data">LATENCIA CORTE DE RIESGO</span>
          <Zap className="w-4 h-4 text-[#00e599]" />
        </div>
        <div className="text-2xl font-bold text-[#00e599] font-mono-data">1.2 seg</div>
        <div className="text-[11px] text-slate-400 mt-1">
          Prevención de error humano en analista
        </div>
      </div>
    </div>
  );
};
