import React, { useState } from 'react';
import { Shield, Lock, Cpu, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('analista.riesgo@banco.com');
  const [password, setPassword] = useState('••••••••••••');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setTimeout(() => {
      onLogin(email);
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-[#0a0f1d] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Cyber Grid & Corporate Blue Glow circles */}
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-slate-800/50 blur-[140px] pointer-events-none" />

      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-md bg-[#0f172a]/95 border border-slate-800 rounded-2xl p-8 shadow-2xl backdrop-blur-xl">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3.5 rounded-2xl bg-[#0a0f1d] border border-blue-500/30 text-blue-400 mb-4 shadow-glow-blue-sm">
            <Cpu className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
            TrustGraph OS
          </h1>
          <p className="text-xs font-mono-data text-slate-400">
            SISTEMA OPERATIVO DE EVALUACIÓN CREDITICIA & AML
          </p>
          <div className="inline-block mt-2.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] font-mono-data text-blue-300">
            CREVOLUTION 2026 // DUAL ENGINE EDITION
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono-data">
              IDENTIFICADOR DE ANALISTA (EMAIL)
            </label>
            <div className="relative">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono-data"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5 font-mono-data">
              TOKEN CRIPTOGRÁFICO DE SESIÓN
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-[#0a0f1d] border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono-data"
              />
            </div>
          </div>

          {/* Zero trust compliance banner */}
          <div className="p-3.5 bg-[#0a0f1d] rounded-xl border border-slate-800 flex items-start gap-3 text-[11px] text-slate-400">
            <Shield className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-300 font-semibold">Zero-Trust Enclave:</span>{' '}
              Los datos se tokenizan de forma irreversible (SHA-256) antes de cualquier cómputo algorítmico.
            </div>
          </div>

          <button
            type="submit"
            disabled={isAuthenticating}
            className="w-full mt-2 py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow-glow-blue-sm transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 cursor-pointer"
          >
            {isAuthenticating ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Desencriptando Terminal...</span>
              </>
            ) : (
              <>
                <span>Acceder a la Terminal de Riesgos</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        {/* Security badges footer */}
        <div className="mt-6 pt-6 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono-data text-slate-400">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-blue-400" /> TLS 1.3 / E2EE
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> Open Finance Ready
          </span>
        </div>
      </div>
    </div>
  );
};
