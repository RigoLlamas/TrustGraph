import React from 'react';
import { X, Shield, Lock, EyeOff, HardDrive } from 'lucide-react';

interface TrustImportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TrustImportModal: React.FC<TrustImportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0f172a] border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0a0f1d] border border-blue-500/20 text-blue-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Módulo "Trust-Import": Privacidad y Seguridad
              </h3>
              <p className="text-xs text-slate-400 font-mono-data">
                Desidentificación de 3 vías según la Documentación Técnica Crevolution 2026
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: 3 Pillars */}
        <div className="p-6 space-y-5">
          <p className="text-xs text-slate-300 leading-relaxed">
            Para garantizar la total confidencialidad de la Información Personal Identificable (PII) 
            y cumplir con normativas de Open Finance sin riesgo de fuga de datos, TrustGraph OS 
            aplica un pipeline de desidentificación previa al análisis algorítmico:
          </p>

          {/* 3 Step Process Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Step 1 */}
            <div className="p-4 bg-[#0a0f1d] rounded-xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-blue-400 mb-2">
                  <EyeOff className="w-5 h-5" />
                  <span className="text-[10px] font-mono-data px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 font-semibold">
                    PASO 1
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white mb-1">Sanitización de PII</h4>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Eliminación inmediata en memoria de nombres, correos electrónicos, CURP y direcciones al importar archivos Open Finance.
                </p>
              </div>
              <div className="mt-3 text-[10px] text-slate-400 font-mono-data">
                ✓ Zero persistent PII
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 bg-[#0a0f1d] rounded-xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-amber-400 mb-2">
                  <Lock className="w-5 h-5" />
                  <span className="text-[10px] font-mono-data px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 font-semibold">
                    PASO 2
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white mb-1">Tokenización Criptográfica</h4>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Transformación matemática irreversible de números de cuenta en hashes alfanuméricos únicos (SHA-256).
                </p>
              </div>
              <div className="mt-3 text-[10px] font-mono-data text-blue-400 truncate">
                0x7f2a9c41...8c1
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-4 bg-[#0a0f1d] rounded-xl border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-sky-400 mb-2">
                  <HardDrive className="w-5 h-5" />
                  <span className="text-[10px] font-mono-data px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 font-semibold">
                    PASO 3
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white mb-1">Memoria Volátil Zero-Trust</h4>
                <p className="text-[11px] text-slate-400 leading-snug">
                  El archivo original y estructuras intermedias en RAM se destruyen inmediatamente tras emitir el dictamen.
                </p>
              </div>
              <div className="mt-3 text-[10px] text-slate-400 font-mono-data">
                ✓ RAM Flush automatic
              </div>
            </div>
          </div>

          {/* Interactive Simulation Preview Box */}
          <div className="bg-[#070b14] border border-slate-800 rounded-xl p-4 font-mono-data text-xs">
            <div className="text-slate-400 text-[11px] mb-2 flex items-center justify-between">
              <span>DEMOSTRACIÓN DE PIPELINE EN VIVO:</span>
              <span className="text-blue-400 font-semibold">ESTADO: ENCRIPTADO</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
              <div className="p-3 rounded-lg bg-red-950/20 border border-red-900/40 text-red-300">
                <span className="text-red-400 block text-[10px] font-bold">DATO ORIGINAL (DESCARTADO):</span>
                Cuenta: 012180004567891234<br />
                Titular: Mario Roberto G.<br />
                Banco: BBVA México
              </div>
              <div className="p-3 rounded-lg bg-blue-950/20 border border-blue-800/40 text-blue-300">
                <span className="text-blue-400 block text-[10px] font-bold">NODO TOKENIZADO EN TRUSTGRAPH:</span>
                ID Nodo: #1 (Target)<br />
                Hash: 0x7f2a9c41b80d...008c1<br />
                Entorno: Zero-Trust Enclave
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 px-6 bg-[#0b1120] border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-glow-blue-sm transition-colors cursor-pointer"
          >
            Entendido, volver a la Terminal
          </button>
        </div>
      </div>
    </div>
  );
};
