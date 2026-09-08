import React, { useState } from 'react';
import { 
  User, 
  Cpu, 
  Zap, 
  ChevronDown,
  ShieldAlert
} from 'lucide-react';
import { DetectionState } from '../../types';
import { UserProfilePanel } from './UserProfilePanel';

interface HeaderProps {
  detectionState: DetectionState;
  onOpenTrustImport: () => void;
  onLogout: () => void;
  userEmail: string;
  animationsDisabled: boolean;
  onToggleAnimations: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  detectionState,
  onOpenTrustImport,
  onLogout,
  userEmail,
  animationsDisabled,
  onToggleAnimations,
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="h-16 bg-[#0f172a]/95 border-b border-slate-800 px-6 flex items-center justify-between z-30 backdrop-blur-md relative">
      {/* Left: Brand / System Status */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-glow-blue-sm">
            <Cpu className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wider text-white">TRUSTGRAPH OS</span>
              <span className="px-2 py-0.5 text-[10px] font-mono-data font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded">
                DUAL ENGINE v2.6
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono-data">
              Crevolution 2026 // Plataforma de Evaluación Crediticia Alternativa
            </p>
          </div>
        </div>
      </div>

      {/* Right: State indicators + Performance Toggle + Analyst Profile Popover */}
      <div className="flex items-center gap-3 sm:gap-4 relative">
        {/* Real-time Engine State Badge */}
        {detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED' ? (
          <div className="flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/40 rounded-full text-xs font-mono-data text-red-400 alert-pulse">
            <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span className="hidden sm:inline">CORTOCIRCUITO AML ACTIVO</span>
            <span className="sm:hidden">AML BLOQUEO</span>
          </div>
        ) : detectionState === 'SCANNING' ? (
          <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/40 rounded-full text-xs font-mono-data text-amber-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="hidden sm:inline">PROCESANDO TOPOLOGÍA...</span>
            <span className="sm:hidden">ANALIZANDO</span>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs font-mono-data text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400"></span>
            <span>MONITOREO EN VIVO</span>
          </div>
        )}

        {/* Quick Performance / Animation Toggle Switch */}
        <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-slate-800">
          <button
            onClick={onToggleAnimations}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono-data border transition-all cursor-pointer ${
              animationsDisabled
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
            title={animationsDisabled ? 'Habilitar animaciones y física de grafos' : 'Desactivar animaciones y pausar física (Modo Ahorro de Recursos)'}
            aria-pressed={animationsDisabled}
          >
            <Zap className={`w-3.5 h-3.5 ${animationsDisabled ? 'text-amber-400' : 'text-blue-400'}`} />
            <span>Animaciones:</span>
            <span className={`font-semibold ${animationsDisabled ? 'text-amber-300' : 'text-blue-400'}`}>
              {animationsDisabled ? 'OFF' : 'ON'}
            </span>
          </button>
        </div>

        {/* User Account Trigger Button (Opens Popover Panel) */}
        <div className="relative pl-3 border-l border-slate-800">
          <button
            onClick={() => setIsProfileOpen((prev) => !prev)}
            className={`flex items-center gap-2.5 p-1 sm:px-2.5 sm:py-1 rounded-xl transition-all cursor-pointer group ${
              isProfileOpen 
                ? 'bg-slate-800 text-white border border-blue-500/40 shadow-glow-blue-sm' 
                : 'hover:bg-slate-800/80 text-slate-300 border border-transparent'
            }`}
            aria-expanded={isProfileOpen}
            aria-haspopup="dialog"
            title="Abrir panel de perfil y estado de sistema"
          >
            <div className="h-8 w-8 rounded-lg bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600/25 transition-colors">
              <User className="w-4 h-4 text-blue-400" />
            </div>

            <div className="text-left hidden sm:block">
              <div className="text-xs font-medium text-slate-200 group-hover:text-white transition-colors flex items-center gap-1">
                <span>{userEmail.split('@')[0]}</span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180 text-blue-400' : ''}`} />
              </div>
              <div className="text-[10px] text-slate-400 font-mono-data">Analista Senior AML</div>
            </div>
          </button>

          {/* Dynamic Profile & Telemetry Popover */}
          <UserProfilePanel
            isOpen={isProfileOpen}
            onClose={() => setIsProfileOpen(false)}
            userEmail={userEmail}
            onLogout={onLogout}
            onOpenTrustImport={onOpenTrustImport}
            animationsDisabled={animationsDisabled}
            onToggleAnimations={onToggleAnimations}
          />
        </div>
      </div>
    </header>
  );
};
