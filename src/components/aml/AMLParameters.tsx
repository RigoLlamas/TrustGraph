import React, { useState } from 'react';
import { Sliders, CheckCircle2, ShieldCheck, Zap, Layers, Clock } from 'lucide-react';
import { AMLParameters as AMLParametersType } from '../../types';

interface AMLParametersProps {
  parameters: AMLParametersType;
  onUpdateParameters: (params: AMLParametersType) => void;
}

export const AMLParameters: React.FC<AMLParametersProps> = ({
  parameters,
  onUpdateParameters,
}) => {
  const [params, setParams] = useState<AMLParametersType>(parameters);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateParameters(params);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="bg-[#121824] border border-[#1e2d42] p-5 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#0a0e17] border border-[#1e2d42] text-[#00e599]">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">
              Configuración de Parámetros del Motor AML
            </h2>
            <p className="text-xs text-slate-400">
              Ajuste de hiperparámetros topológicos y sensibilidad de cortocircuito para detección de lavado.
            </p>
          </div>
        </div>
      </div>

      {/* Configuration Form */}
      <form onSubmit={handleSave} className="bg-[#121824] border border-[#1e2d42] p-6 rounded-2xl space-y-6">
        {/* Param 1: Fan-In Sensitivity */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-200 flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#00e599]" />
              <span>Sensibilidad del Patrón Fan-In (Concentración Rápida)</span>
            </label>
            <span className="text-xs font-mono-data px-2 py-0.5 rounded bg-[#0a0e17] border border-[#1e2d42] text-[#00e599] font-bold">
              {params.fanInSensitivity}%
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Define el umbral de correlación temporal y dispersión de cuentas mula requeridas para activar la alarma.
          </p>
          <input
            type="range"
            min="10"
            max="100"
            value={params.fanInSensitivity}
            onChange={(e) => setParams({ ...params, fanInSensitivity: Number(e.target.value) })}
            className="w-full accent-[#00e599] cursor-pointer"
          />
        </div>

        {/* Param 2: Graph Depth Hops */}
        <div className="space-y-2 pt-4 border-t border-[#1e2d42]">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#00e599]" />
              <span>Profundidad Topológica del Grafo (Saltos / Hops)</span>
            </label>
            <span className="text-xs font-mono-data px-2 py-0.5 rounded bg-[#0a0e17] border border-[#1e2d42] text-slate-300">
              {params.graphDepthHops} Saltos
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Nivel de rastreo transaccional hacia atrás en la cadena de transferencias interbancarias.
          </p>
          <select
            value={params.graphDepthHops}
            onChange={(e) => setParams({ ...params, graphDepthHops: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-[#0a0e17] border border-[#1e2d42] rounded-lg text-xs text-slate-200 focus:outline-none focus:border-[#00e599]"
          >
            <option value={1}>Nivel 1 (Directo - Solo pagadores inmediatos)</option>
            <option value={2}>Nivel 2 (Cuentas Puente y primer salto)</option>
            <option value={3}>Nivel 3 (Deep Network - Red multicanal completa)</option>
          </select>
        </div>

        {/* Param 3: Temporal Window */}
        <div className="space-y-2 pt-4 border-t border-[#1e2d42]">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-200 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#00e599]" />
              <span>Ventana Temporal de Concentración</span>
            </label>
            <span className="text-xs font-mono-data px-2 py-0.5 rounded bg-[#0a0e17] border border-[#1e2d42] text-slate-300">
              {params.temporalThresholdHours} horas
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Intervalo máximo para considerar simultáneos múltiples envíos hacia cuentas puente.
          </p>
          <select
            value={params.temporalThresholdHours}
            onChange={(e) => setParams({ ...params, temporalThresholdHours: Number(e.target.value) })}
            className="w-full px-3 py-2 bg-[#0a0e17] border border-[#1e2d42] rounded-lg text-xs text-slate-200 focus:outline-none focus:border-[#00e599]"
          >
            <option value={12}>12 Horas (Ultra-rápido / Flash mule)</option>
            <option value={24}>24 Horas (Estándar recomendado)</option>
            <option value={48}>48 Horas (Amplio espectro)</option>
          </select>
        </div>

        {/* Param 4: Automatic Short-Circuit Switch */}
        <div className="pt-4 border-t border-[#1e2d42] flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00e599]" />
              <span>Lógica de Cortocircuito Automático (Short-Circuit)</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Anula automáticamente la capacidad crediticia y bloquea la interfaz sin depender del juicio humano.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={params.autoShortCircuit}
              onChange={(e) => setParams({ ...params, autoShortCircuit: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-[#0a0e17] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00e599]"></div>
          </label>
        </div>

        {/* Save button & success alert */}
        <div className="pt-4 border-t border-[#1e2d42] flex items-center justify-between">
          {savedSuccess ? (
            <div className="flex items-center gap-2 text-xs text-[#00e599] font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Parámetros actualizados y propagados al motor.</span>
            </div>
          ) : (
            <div className="text-[11px] text-slate-500 font-mono-data">
              Los cambios afectan la evaluación en tiempo real.
            </div>
          )}

          <button
            type="submit"
            className="px-5 py-2.5 bg-[#00e599] hover:bg-[#00c784] text-[#0a0e17] font-semibold text-xs rounded-xl shadow-neon-mint transition-all cursor-pointer"
          >
            Guardar Reglas del Motor
          </button>
        </div>
      </form>
    </div>
  );
};
