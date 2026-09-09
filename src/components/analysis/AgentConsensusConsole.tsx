import React, { useState } from 'react';
import { 
  Bot, 
  ShieldAlert, 
  Scale, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp, 
  Lock, 
  Activity,
  Award
} from 'lucide-react';
import { CommitteeConsensus, AgentVerdict } from '../../types';

interface AgentConsensusConsoleProps {
  consensus: CommitteeConsensus | null;
  isScanning: boolean;
}

export const AgentConsensusConsole: React.FC<AgentConsensusConsoleProps> = ({
  consensus,
  isScanning,
}) => {
  const [expandedAgentId, setExpandedAgentId] = useState<string | null>(null);

  const toggleExpand = (agentId: string) => {
    setExpandedAgentId((prev) => (prev === agentId ? null : agentId));
  };

  if (!consensus && !isScanning) {
    return (
      <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0a0f1d] border border-blue-500/20 text-blue-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono-data">
                Comité de Agentes de Riesgo Diferenciados
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                3 Agentes Autónomos Especializados + 1 Agente Árbitro de Consenso
              </p>
            </div>
          </div>
          <span className="px-3 py-1 text-[11px] font-mono-data rounded-lg bg-blue-950/40 text-blue-300 border border-blue-800/40">
            EN ESPERA DE DELIBERACIÓN
          </span>
        </div>
      </div>
    );
  }

  if (isScanning) {
    return (
      <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono-data">
              Comité en Deliberación Concurrente...
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Los agentes especializados evalúan flujos Open Finance, topología de red y enclave de privacidad
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono-data text-slate-300">
          <div className="p-3 bg-[#0a0f1d] rounded-xl border border-slate-800 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-ping" />
            <span>Underwriter: Modelando Flujo Neto...</span>
          </div>
          <div className="p-3 bg-[#0a0f1d] rounded-xl border border-slate-800 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
            <span>Sentinel: Trazando Grafo Fan-In...</span>
          </div>
          <div className="p-3 bg-[#0a0f1d] rounded-xl border border-slate-800 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-ping" />
            <span>Zero-Trust: Enclave SHA-256 Activo...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!consensus) return null;

  const isShortCircuit = consensus.shortCircuitTriggered;

  const getAgentIcon = (role: AgentVerdict['agentRole']) => {
    switch (role) {
      case 'underwriter':
        return <Award className="w-4 h-4 text-blue-400" />;
      case 'network_sentinel':
        return <ShieldAlert className="w-4 h-4 text-red-400" />;
      case 'zero_trust_enclave':
        return <Lock className="w-4 h-4 text-sky-400" />;
      default:
        return <Bot className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusBadge = (status: AgentVerdict['status']) => {
    switch (status) {
      case 'APPROVED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-data font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-blue-400" /> APROBADO
          </span>
        );
      case 'VETO':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-data font-semibold bg-red-500/20 text-red-300 border border-red-500/40 flex items-center gap-1 alert-pulse">
            <AlertTriangle className="w-3 h-3 text-red-400" /> VETO CRÍTICO
          </span>
        );
      case 'FLAGGED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-data font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-amber-400" /> ADVERTENCIA
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-data text-slate-400 bg-slate-800">
            EN ANÁLISIS
          </span>
        );
    }
  };

  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono-data">
                Comité de Agentes de Riesgo Diferenciados
              </h3>
              <span className="px-2 py-0.5 text-[9px] font-mono-data rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 font-semibold">
                SISTEMA MULTI-AGENTE
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Deliberación algorítmica colegiada con gobernanza de seguridad vinculante
            </p>
          </div>
        </div>

        {/* Global Consensus Badge */}
        <div>
          {isShortCircuit ? (
            <div className="px-3.5 py-1.5 bg-red-950/40 border border-red-500/50 text-red-300 font-mono-data text-xs rounded-xl font-semibold flex items-center gap-2 alert-pulse">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span>CORTOCIRCUITO AML EJECUTADO</span>
            </div>
          ) : consensus.overallVerdict === 'APPROVED' ? (
            <div className="px-3.5 py-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-300 font-mono-data text-xs rounded-xl font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <span>CONSENSO FAVORABLE (CRÉDITO AUTORIZADO)</span>
            </div>
          ) : (
            <div className="px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono-data text-xs rounded-xl font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>SOLICITUD EN REVISIÓN</span>
            </div>
          )}
        </div>
      </div>

      {/* Chief Risk Arbiter Rationale Banner */}
      <div
        className={`p-4 rounded-xl border text-xs leading-relaxed transition-all font-mono-data ${
          isShortCircuit
            ? 'bg-red-950/30 border-red-500/50 text-red-200'
            : 'bg-[#0a0f1d] border-slate-800 text-slate-300'
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold flex items-center gap-2 text-white uppercase text-[11px]">
            <Scale className={`w-4 h-4 ${isShortCircuit ? 'text-red-400' : 'text-blue-400'}`} />
            Dictamen del Chief Risk Arbiter (Orquestador):
          </span>
          <span className="text-[10px] text-slate-400">
            Hash Auditoría: <span className="text-blue-400 font-mono-data">{consensus.auditHash}</span>
          </span>
        </div>
        <p className="text-slate-300">{consensus.arbiterRationale}</p>
      </div>

      {/* 3 Specialized Agents Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {consensus.agentVerdicts.map((agent) => {
          const isExpanded = expandedAgentId === agent.agentId;
          const isVeto = agent.status === 'VETO';

          return (
            <div
              key={agent.agentId}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                isVeto
                  ? 'bg-red-950/20 border-red-500/40 hover:border-red-500/60'
                  : 'bg-[#0a0f1d] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                {/* Agent Header */}
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
                      {getAgentIcon(agent.agentRole)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">
                        {agent.agentName}
                      </h4>
                      <div className="text-[10px] text-slate-400 font-mono-data">
                        Confianza: <span className="text-blue-400 font-semibold">{agent.confidenceScore}%</span>
                      </div>
                    </div>
                  </div>
                  {getStatusBadge(agent.status)}
                </div>

                {/* Agent Summary */}
                <p className="text-[11px] text-slate-300 leading-snug mb-3">
                  {agent.summary}
                </p>

                {/* Expandable Key Findings */}
                {isExpanded && (
                  <div className="mt-2.5 pt-2.5 border-t border-slate-800 text-[11px] space-y-1.5 text-slate-300 animate-fadeIn">
                    <div className="font-mono-data text-[10px] text-slate-400 uppercase font-bold">
                      Métricas & Evidencia Evaluada:
                    </div>
                    <ul className="space-y-1 pl-3 list-disc text-slate-400 text-[10px]">
                      {agent.keyFindings.map((finding, idx) => (
                        <li key={idx} className="leading-tight">
                          <span className="text-slate-300">{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Expand Toggle */}
              <button
                onClick={() => toggleExpand(agent.agentId)}
                className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono-data text-slate-400 hover:text-blue-400 transition-colors w-full cursor-pointer"
              >
                <span>{isExpanded ? 'Ocultar evidencia' : 'Ver desglose técnico'}</span>
                {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
