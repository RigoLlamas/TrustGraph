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
    <div className="min-h-screen w-full bg-[#0a0e17] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Cyber Grid & Glow circles */}
      <div className="absolute inset-0 cyber-grid opacity-60 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#00e599]/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#1e2d42]/60 blur-[140px] pointer-events-none" />

      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-md bg-[#121824]/90 border border-[#1e2d42] rounded-2xl p-8 shadow-2xl backdrop-blur-xl">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-[#0a0e17] border border-[#1e2d42] text-[#00e599] mb-4 shadow-neon-mint">
            <Cpu className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
            TrustGraph OS
          </h1>
          <p className="text-xs font-mono-data text-slate-400">
            SISTEMA OPERATIVO DE EVALUACIÓN CREDITICIA & AML
          </p>
          <div className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-[#00e599]/10 border border-[#00e599]/30 text-[10px] font-mono-data text-[#00e599]">
            CREVOLUTION HACKATÓN 2026 // DUAL ENGINE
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
                className="w-full px-4 py-2.5 bg-[#0a0e17] border border-[#1e2d42] rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00e599] focus:ring-1 focus:ring-[#00e599] transition-all font-mono-data"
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
                className="w-full px-4 py-2.5 bg-[#0a0e17] border border-[#1e2d42] rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00e599] focus:ring-1 focus:ring-[#00e599] transition-all font-mono-data"
              />
            </div>
          </div>

          {/* Zero trust compliance banner */}
          <div className="p-3 bg-[#0a0e17] rounded-lg border border-[#1e2d42] flex items-start gap-2.5 text-[11px] text-slate-400">
            <Shield className="w-4 h-4 text-[#00e599] shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-300 font-semibold">Zero-Trust Enclave:</span>{' '}
              Los datos se tokenizan de forma irreversible (SHA-256) antes de cualquier cómputo algorítmico.
            </div>
          </div>

          <button
            type="submit"
            disabled={isAuthenticating}
            className="w-full mt-2 py-3 px-4 bg-[#00e599] hover:bg-[#00c784] text-[#0a0e17] font-semibold text-sm rounded-lg shadow-neon-mint transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 cursor-pointer"
          >
            {isAuthenticating ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-[#0a0e17] border-t-transparent animate-spin" />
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
        <div className="mt-6 pt-6 border-t border-[#1e2d42] flex items-center justify-between text-[11px] font-mono-data text-slate-500">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-[#00e599]" /> TLS 1.3 / E2EE
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-[#00e599]" /> Open Finance Ready
          </span>
        </div>
      </div>
    </div>
  );
};
