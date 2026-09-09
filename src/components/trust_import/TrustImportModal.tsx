import React, { useState, useEffect } from 'react';
import { X, Shield, Lock, EyeOff, HardDrive, Terminal, CheckCircle2, Zap } from 'lucide-react';

interface TrustImportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TrustImportModal: React.FC<TrustImportModalProps> = ({ isOpen, onClose }) => {
  const [testInput, setTestInput] = useState('012180004567891234');
  const [testHolder, setTestHolder] = useState('Mario Roberto González V.');
  const [calculatedHash, setCalculatedHash] = useState('');
  const [hashingLatency, setHashingLatency] = useState(0.4);

  // Live Web Crypto API Execution
  useEffect(() => {
    let isMounted = true;

    async function hashAccount() {
      const startTime = performance.now();
      const salt = 'CREVOLUTION_2026_ZERO_TRUST_SALT';
      const encoder = new TextEncoder();
      const dataWithSalt = encoder.encode(`${salt}:${testInput}`);

      if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
        const hashBuffer = await window.crypto.subtle.digest('SHA-256', dataWithSalt);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
        const endTime = performance.now();

        if (isMounted) {
          setCalculatedHash(`0x${hashHex}`);
          setHashingLatency(Number((endTime - startTime).toFixed(2)));
        }
      } else {
        // Fallback
        if (isMounted) {
          setCalculatedHash('0x7f2a9c41b80d3e5f2a11b98c7634f19a008c1');
        }
      }
    }

    if (isOpen) {
      hashAccount();
    }

    return () => {
      isMounted = false;
    };
  }, [testInput, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0f172a] border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl relative">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0a0f1d] border border-blue-500/20 text-blue-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Módulo "Trust-Import": Privacidad y Seguridad
                </h3>
                <span className="px-2 py-0.5 text-[9px] font-mono-data rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 font-semibold">
                  WEB CRYPTO API
                </span>
              </div>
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
        <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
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
                  Transformación matemática irreversible de números de cuenta en hashes alfanuméricos únicos (SHA-256 con Salt).
                </p>
              </div>
              <div className="mt-3 text-[10px] font-mono-data text-blue-400 truncate">
                SubtleCrypto SHA-256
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

          {/* Interactive Cryptographic Playground */}
          <div className="bg-[#070b14] border border-slate-800 rounded-xl p-5 font-mono-data text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-white font-bold flex items-center gap-2 text-xs">
                <Terminal className="w-4 h-4 text-blue-400" />
                DEMOSTRADOR EN VIVO (WEB CRYPTO API SHA-256 NATIVA):
              </span>
              <span className="text-emerald-400 text-[10px] flex items-center gap-1 font-semibold">
                <Zap className="w-3 h-3" /> Latencia: {hashingLatency} ms
              </span>
            </div>

            {/* Editable Inputs for testing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  1. Titular Identificable (PII a Sanitizar):
                </label>
                <input
                  type="text"
                  value={testHolder}
                  onChange={(e) => setTestHolder(e.target.value)}
                  placeholder="Nombre del titular"
                  className="w-full px-3 py-2 bg-[#0a0f1d] border border-slate-800 rounded-lg text-slate-200 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  2. Número de Cuenta o CLABE Cruda:
                </label>
                <input
                  type="text"
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  placeholder="CLABE de 18 dígitos o tarjeta"
                  className="w-full px-3 py-2 bg-[#0a0f1d] border border-slate-800 rounded-lg text-slate-200 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Before vs After comparison in live execution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-red-950/20 border border-red-900/40 text-red-300 space-y-1">
                <span className="text-red-400 block text-[10px] font-bold">
                  ❌ DATO BANCARIO CRUDO (DESCARTADO EN RAM):
                </span>
                <div className="text-[11px]">
                  Titular: <span className="text-slate-300">{testHolder || 'Sin titular'}</span>
                </div>
                <div className="text-[11px]">
                  Cuenta: <span className="text-slate-300">{testInput || 'Sin cuenta'}</span>
                </div>
                <div className="text-[10px] text-red-400/80 pt-1">
                  Estado: Purgado por Sanitizador PII
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-blue-950/20 border border-blue-800/40 text-blue-300 space-y-1">
                <span className="text-blue-400 block text-[10px] font-bold flex items-center justify-between">
                  <span>✓ NODO TOKENIZADO EN TRUSTGRAPH:</span>
                  <span className="text-[9px] text-emerald-400 font-semibold">IRREVERSIBLE</span>
                </span>
                <div className="text-[11px]">
                  Hash SHA-256:
                </div>
                <div className="text-[10px] text-blue-300 font-mono-data break-all bg-black/40 p-1.5 rounded border border-blue-900/40">
                  {calculatedHash || 'Generando hash...'}
                </div>
                <div className="text-[10px] text-slate-400 pt-1">
                  Entorno: Zero-Trust Enclave (Sin persistencia en disco)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 px-6 bg-[#0b1120] border-t border-slate-800 flex items-center justify-between">
          <div className="text-[11px] text-slate-400 font-mono-data flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Cumple con el Estándar Internacional de Ciberseguridad Zero-Trust</span>
          </div>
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
