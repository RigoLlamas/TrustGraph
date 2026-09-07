import React from 'react';
import { 
  Inbox, 
  GitBranch, 
  Sliders, 
  ShieldCheck, 
  FileWarning, 
  Terminal,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { ActiveView, DetectionState } from '../../types';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  detectionState: DetectionState;
  onOpenTrustImport: () => void;
  hasAuditedDemo: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  detectionState,
  onOpenTrustImport,
  hasAuditedDemo,
}) => {
  const isDanger = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';

  return (
    <aside className="w-64 bg-[#121824] border-r border-[#1e2d42] flex flex-col justify-between p-4 select-none">
      <div>
        {/* Terminal Section Header */}
        <div className="px-3 py-2 mb-4 bg-[#0a0e17] rounded-lg border border-[#1e2d42] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#00e599]" />
            <span className="text-[11px] font-mono-data text-slate-300 font-semibold tracking-wide">
              TERMINAL // NODE 04
            </span>
          </div>
          <span className="h-1.5 w-1.5 rounded-full bg-[#00e599] animate-ping" />
        </div>

        <nav className="space-y-1.5">
          {/* 1. Inbox Solicitudes */}
          <button
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'dashboard'
                ? 'bg-[#1a2234] text-[#00e599] border-l-4 border-[#00e599] shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#1a2234]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Inbox className="w-4 h-4" />
              <span>Red de Solicitudes</span>
            </div>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#0a0e17] text-slate-400 font-mono-data">
              4
            </span>
          </button>

          {/* 2. Análisis de Perfil */}
          <button
            onClick={() => setActiveView('analysis')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'analysis'
                ? isDanger
                  ? 'bg-red-500/10 text-red-400 border-l-4 border-red-500'
                  : 'bg-[#1a2234] text-[#00e599] border-l-4 border-[#00e599]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#1a2234]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <GitBranch className={`w-4 h-4 ${isDanger ? 'text-red-400' : ''}`} />
              <span>Auditoría de Perfil</span>
            </div>
            {isDanger && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-950/80 text-red-300 font-mono-data border border-red-800 animate-pulse">
                ALERTA
              </span>
            )}
          </button>

          {/* 3. Parámetros AML */}
          <button
            onClick={() => setActiveView('parameters')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
              activeView === 'parameters'
                ? 'bg-[#1a2234] text-[#00e599] border-l-4 border-[#00e599]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#1a2234]/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Sliders className="w-4 h-4" />
              <span>Parámetros del Motor</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          </button>

          {/* 4. Reporte Oficial (Si hubo cortocircuito o auditoría) */}
          {(hasAuditedDemo || isDanger) && (
            <button
              onClick={() => setActiveView('report')}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeView === 'report'
                  ? 'bg-red-900/20 text-red-400 border-l-4 border-red-500'
                  : 'text-red-400/80 hover:text-red-300 hover:bg-red-950/30'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileWarning className="w-4 h-4 text-red-400" />
                <span>Dictamen / Reporte ROS</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-900/40 text-red-300 font-mono-data">
                TG-902
              </span>
            </button>
          )}

          {/* 5. Trust-Import Protocol Trigger */}
          <div className="pt-4 border-t border-[#1e2d42] mt-4">
            <div className="px-3 py-1 text-[11px] font-mono-data text-slate-500 uppercase tracking-wider">
              Seguridad Bancaria
            </div>
            <button
              onClick={onOpenTrustImport}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-[#00e599] hover:bg-[#1a2234] transition-colors"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00e599]" />
                <span>Módulo Trust-Import</span>
              </div>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom Technical Spec Box */}
      <div className="p-3 bg-[#0a0e17] rounded-xl border border-[#1e2d42] text-[11px]">
        <div className="flex items-center justify-between text-slate-400 mb-1.5">
          <span className="font-mono-data">Módulo Criptográfico</span>
          <span className="text-[#00e599] font-mono-data">SHA-256</span>
        </div>
        <div className="w-full bg-[#121824] rounded-full h-1.5 overflow-hidden mb-2">
          <div className="bg-[#00e599] h-full rounded-full w-[94%] animate-pulse" />
        </div>
        <div className="text-[10px] text-slate-500 leading-tight">
          Criptografía nativa en memoria volátil sin persistencia de PII en disco.
        </div>
      </div>
    </aside>
  );
};
