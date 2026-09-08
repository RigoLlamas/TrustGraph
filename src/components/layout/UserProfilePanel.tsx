import React, { useEffect, useRef } from 'react';
import { 
  User, 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Activity, 
  Zap, 
  LogOut, 
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

interface UserProfilePanelProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail: string;
  onLogout: () => void;
  onOpenTrustImport: () => void;
  animationsDisabled: boolean;
  onToggleAnimations: () => void;
}

export const UserProfilePanel: React.FC<UserProfilePanelProps> = ({
  isOpen,
  onClose,
  userEmail,
  onLogout,
  onOpenTrustImport,
  animationsDisabled,
  onToggleAnimations,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on Click Outside or Escape Key
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      className="absolute right-0 top-14 w-84 sm:w-96 bg-[#0f172a] border border-slate-700/70 rounded-2xl shadow-2xl p-5 z-50 text-slate-200 backdrop-blur-xl animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-profile-heading"
    >
      {/* 1. Header: User Identification */}
      <div className="flex items-center gap-3.5 pb-4 border-b border-slate-800">
        <div className="h-11 w-11 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
          <User className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 id="user-profile-heading" className="text-sm font-semibold text-white truncate">
              {userEmail.split('@')[0]}
            </h4>
            <span className="px-2 py-0.5 text-[9px] font-mono-data uppercase font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30 rounded-full">
              Activo
            </span>
          </div>
          <p className="text-xs text-slate-400 truncate">{userEmail}</p>
          <p className="text-[11px] text-slate-500 font-mono-data mt-0.5">
            Rol: Analista Senior AML / Riesgo Bancario
          </p>
        </div>
      </div>

      {/* 2. Technical Telemetry & System Status (Desaturated from main views) */}
      <div className="py-4 border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono-data uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-blue-400" />
            Telemetría de Conexión
          </span>
          <span className="text-[10px] font-mono-data text-blue-400 bg-blue-950/60 px-2 py-0.5 rounded border border-blue-900/60">
            TLS 1.3 // E2EE
          </span>
        </div>

        {/* Primary required status line */}
        <div className="p-3 bg-[#0a0f1d] border border-blue-950/80 rounded-xl space-y-2">
          <div className="flex items-start gap-2 text-xs">
            <span className="relative flex h-2 w-2 mt-1 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            <div className="font-mono-data text-xs text-blue-300 font-medium leading-tight">
              ● Conexión segura con API Open Finance activa
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/80 text-[10px] font-mono-data text-slate-400">
            <div>Latencia: <span className="text-slate-200">38 ms</span></div>
            <div className="text-right">Sincronización: <span className="text-slate-200">100% OK</span></div>
          </div>
        </div>

        {/* Architecture Enclave Details */}
        <div className="space-y-1.5 text-xs text-slate-300">
          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/60">
            <span className="flex items-center gap-2 text-[11px]">
              <Lock className="w-3.5 h-3.5 text-blue-400" />
              Zero-Trust RAM Enclave
            </span>
            <span className="text-[10px] font-mono-data text-slate-300">En memoria (Sin disco)</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900/60 border border-slate-800/60">
            <span className="flex items-center gap-2 text-[11px]">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              Sanitización PII
            </span>
            <span className="text-[10px] font-mono-data text-blue-400 font-medium">SHA-256 Hashing</span>
          </div>
        </div>
      </div>

      {/* 3. Performance Preferences: Toggle Animations */}
      <div className="py-3.5 border-b border-slate-800">
        <div className="flex items-center justify-between">
          <div className="pr-3">
            <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <Zap className={`w-3.5 h-3.5 ${animationsDisabled ? 'text-amber-400' : 'text-blue-400'}`} />
              <span>Desactivar Animaciones</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
              Detiene la física en Vis.js y desactiva transiciones CSS para equipos de recursos limitados.
            </p>
          </div>

          <label className="relative inline-flex items-center cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={animationsDisabled}
              onChange={onToggleAnimations}
              className="sr-only peer"
              aria-label="Desactivar animaciones de interfaz y física de grafos"
            />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {animationsDisabled && (
          <div className="mt-2 py-1 px-2.5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[10px] font-mono-data text-amber-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-amber-400 shrink-0" />
            <span>Modo estático activo: renderizado estático de alto rendimiento</span>
          </div>
        )}
      </div>

      {/* 4. Action Buttons */}
      <div className="pt-3 space-y-1.5">
        <button
          onClick={() => {
            onClose();
            onOpenTrustImport();
          }}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            Auditar Arquitectura de Privacidad
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
        </button>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-950/30 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Cerrar Sesión Segura</span>
        </button>
      </div>
    </div>
  );
};
