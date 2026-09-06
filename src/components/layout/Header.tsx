import { Shield, Lock, User, Cpu, AlertTriangle } from 'lucide-react';
import { DetectionState } from '../../types';

interface HeaderProps {
  detectionState: DetectionState;
  onOpenTrustImport: () => void;
  onLogout: () => void;
  userEmail: string;
}

export const Header: React.FC<HeaderProps> = ({
  detectionState,
  onOpenTrustImport,
  onLogout,
  userEmail,
}) => {
  return (
    <header className="h-16 bg-[#121824]/90 border-b border-[#1e2d42] px-6 flex items-center justify-between z-20 backdrop-blur-md">
      {/* Left: Brand / System Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-cyber-surface border border-cyber-border flex items-center justify-center text-cyber-mint shadow-neon-mint">
            <Cpu className="w-5 h-5 text-[#00e599]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wider text-white">TRUSTGRAPH OS</span>
              <span className="px-2 py-0.5 text-[10px] font-mono-data font-semibold bg-[#00e599]/10 text-[#00e599] border border-[#00e599]/30 rounded">
                DUAL ENGINE v2.6
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono-data">
              Crevolution Hackatón 2026 // Motor de Riesgo Alternativo
            </p>
          </div>
        </div>

        {/* Security badges */}
        <div className="hidden lg:flex items-center gap-2 ml-4 pl-4 border-l border-[#1e2d42]">
          <button
            onClick={onOpenTrustImport}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0a0e17] border border-[#1e2d42] hover:border-[#00e599]/50 transition-colors text-[11px] text-slate-300 group"
            title="Ver arquitectura de privacidad de 3 vías"
          >
            <Shield className="w-3.5 h-3.5 text-[#00e599] group-hover:scale-110 transition-transform" />
            <span className="font-mono-data">Trust-Import:</span>
            <span className="text-[#00e599] font-medium">PII Sanitizado</span>
          </button>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0a0e17] border border-[#1e2d42] text-[11px] text-slate-300">
            <Lock className="w-3.5 h-3.5 text-[#00e599]" />
            <span className="font-mono-data text-slate-400">Zero-Trust RAM Enclave</span>
          </div>
        </div>
      </div>

      {/* Right: State indicator + Analyst Profile */}
      <div className="flex items-center gap-4">
        {/* Real-time Engine State Badge */}
        {detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED' ? (
          <div className="flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/50 rounded-full text-xs font-mono-data text-red-400 alert-pulse">
            <AlertTriangle className="w-4 h-4 text-red-400 animate-bounce" />
            <span>CORTOCIRCUITO AML ACTIVO</span>
          </div>
        ) : detectionState === 'SCANNING' ? (
          <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/50 rounded-full text-xs font-mono-data text-amber-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>PROCESANDO TOPOLOGÍA...</span>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-[#00e599]/10 border border-[#00e599]/30 rounded-full text-xs font-mono-data text-[#00e599]">
            <span className="h-2 w-2 rounded-full bg-[#00e599] animate-pulse"></span>
            <span>MONITOREO ACTIVO</span>
          </div>
        )}

        {/* User Account */}
        <div className="flex items-center gap-3 pl-3 border-l border-[#1e2d42]">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-medium text-slate-200">{userEmail}</div>
            <div className="text-[10px] text-slate-400 font-mono-data">Analista Senior AML</div>
          </div>
          <div className="h-8 w-8 rounded-full bg-[#1a2234] border border-[#1e2d42] flex items-center justify-center text-slate-300">
            <User className="w-4 h-4 text-[#00e599]" />
          </div>
          <button
            onClick={onLogout}
            className="text-xs text-slate-400 hover:text-red-400 px-2 py-1 rounded hover:bg-[#1a2234] transition-colors"
            title="Cerrar sesión"
          >
            Salir
          </button>
        </div>
      </div>
    </header>
  );
};
