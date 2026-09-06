import React, { useState } from 'react';
import { Search, ShieldAlert, ArrowUpRight, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { Applicant, DetectionState } from '../../types';

interface RequestInboxTableProps {
  applicants: Applicant[];
  onSelectApplicant: (applicant: Applicant) => void;
  detectionState: DetectionState;
}

export const RequestInboxTable: React.FC<RequestInboxTableProps> = ({
  applicants,
  onSelectApplicant,
  detectionState,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const isAlarm = detectionState === 'SHORT_CIRCUIT' || detectionState === 'BLOCKED';

  const filteredApplicants = applicants.filter(
    (app) =>
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.applicantId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#121824] border border-[#1e2d42] rounded-2xl overflow-hidden shadow-xl">
      {/* Table Header & Controls */}
      <div className="p-5 border-b border-[#1e2d42] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Bandeja de Entrada de Solicitudes</span>
            <span className="px-2 py-0.5 text-[10px] font-mono-data bg-[#1a2234] text-slate-300 border border-[#1e2d42] rounded">
              Tiempo Real Open Finance
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Selecciona el caso de prueba para correlacionar la capacidad de pago con la topología de red.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por ID, nombre o rol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#0a0e17] border border-[#1e2d42] rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#00e599] transition-colors"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0e131f] border-b border-[#1e2d42]">
              <th className="py-3 px-4 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                ID Solicitud
              </th>
              <th className="py-3 px-4 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Sujeto / Ocupación
              </th>
              <th className="py-3 px-4 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Monto Solicitado
              </th>
              <th className="py-3 px-4 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Categoría de Riesgo
              </th>
              <th className="py-3 px-4 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Estatus Dual Engine
              </th>
              <th className="py-3 px-4 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider text-right">
                Acción
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e2d42] text-sm">
            {filteredApplicants.map((app) => {
              const isTargetDemo = app.isDemo;
              return (
                <tr
                  key={app.id}
                  className={`transition-colors ${
                    isTargetDemo
                      ? isAlarm
                        ? 'bg-red-950/20 hover:bg-red-950/30'
                        : 'bg-[#00e599]/5 hover:bg-[#00e599]/10'
                      : 'hover:bg-[#1a2234]/50'
                  }`}
                >
                  {/* ID */}
                  <td className="py-4 px-4 font-mono-data text-xs">
                    <span
                      className={`font-semibold ${
                        isTargetDemo
                          ? isAlarm
                            ? 'text-red-400'
                            : 'text-[#00e599]'
                          : 'text-slate-400'
                      }`}
                    >
                      {app.applicantId}
                    </span>
                  </td>

                  {/* Name & Role */}
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-100 flex items-center gap-2">
                      <span>{app.name}</span>
                      {isTargetDemo && (
                        <span className="px-1.5 py-0.5 text-[9px] font-mono-data bg-[#00e599]/15 text-[#00e599] border border-[#00e599]/30 rounded">
                          Caso Hackatón
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400">{app.role}</div>
                  </td>

                  {/* Amount */}
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-100">
                      ${app.amount.toLocaleString()} {app.currency}
                    </div>
                    <div className="text-[11px] text-slate-400">Microcrédito Flex</div>
                  </td>

                  {/* Risk Category */}
                  <td className="py-4 px-4">
                    {app.riskCategory === 'Crítico' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/30">
                        <AlertTriangle className="w-3 h-3" />
                        Crítico (Fan-In)
                      </span>
                    ) : app.riskCategory === 'Medio' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                        <Clock className="w-3 h-3" />
                        Medio (Freelance)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#00e599]/10 text-[#00e599] border border-[#00e599]/30">
                        <CheckCircle2 className="w-3 h-3" />
                        Bajo
                      </span>
                    )}
                  </td>

                  {/* Dual Engine Status */}
                  <td className="py-4 px-4">
                    {isTargetDemo && isAlarm ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono-data bg-red-900/40 text-red-300 border border-red-700/60 font-semibold animate-pulse">
                        <ShieldAlert className="w-3 h-3 text-red-400" />
                        BLOQUEADO (CORTOCIRCUITO)
                      </span>
                    ) : (
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs font-mono-data ${
                          isTargetDemo
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            : 'bg-[#1a2234] text-slate-400'
                        }`}
                      >
                        {app.status}
                      </span>
                    )}
                  </td>

                  {/* Action Button */}
                  <td className="py-4 px-4 text-right">
                    {isTargetDemo ? (
                      <button
                        onClick={() => onSelectApplicant(app)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isAlarm
                            ? 'bg-red-500 hover:bg-red-600 text-white shadow-neon-danger'
                            : 'bg-[#00e599] hover:bg-[#00c784] text-[#0a0e17] shadow-neon-mint hover:-translate-y-0.5'
                        }`}
                      >
                        <span>{isAlarm ? 'Ver Bloqueo AML' : 'Auditar Perfil'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        disabled
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 bg-[#0a0e17] border border-[#1e2d42] cursor-not-allowed opacity-60"
                      >
                        Historial Validado
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="p-4 bg-[#0e131f] border-t border-[#1e2d42] flex items-center justify-between text-xs text-slate-400">
        <span>Mostrando {filteredApplicants.length} solicitudes activas</span>
        <span className="font-mono-data text-[11px] text-[#00e599]">
          ● Conexión segura con API Open Finance activa
        </span>
      </div>
    </div>
  );
};
