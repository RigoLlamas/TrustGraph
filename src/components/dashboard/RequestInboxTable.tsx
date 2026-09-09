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
    <div className="bg-[#0f172a] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      {/* Table Header & Controls with enhanced whitespace */}
      <div className="p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-bold text-white tracking-tight">
              Bandeja de Entrada de Solicitudes
            </h2>
            <span className="px-2.5 py-0.5 text-[10px] font-mono-data bg-slate-900 text-blue-300 border border-slate-800 rounded-md">
              Tiempo Real Open Finance
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Selecciona un caso crediticio para auditar la correlación entre capacidad de pago y topología de red.
          </p>
        </div>

        {/* Search input with corporate focus */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por ID, nombre o rol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#0a0f1d] border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-sans"
          />
        </div>
      </div>

      {/* Table Container with relaxed padding & clearer hierarchy */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0b1120] border-b border-slate-800">
              <th className="py-3.5 px-6 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                ID Solicitud
              </th>
              <th className="py-3.5 px-6 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Sujeto / Ocupación
              </th>
              <th className="py-3.5 px-6 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Monto Solicitado
              </th>
              <th className="py-3.5 px-6 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Categoría de Riesgo
              </th>
              <th className="py-3.5 px-6 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider">
                Estatus Dual Engine
              </th>
              <th className="py-3.5 px-6 text-[11px] font-mono-data text-slate-400 uppercase tracking-wider text-right">
                Acción
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-sm">
            {filteredApplicants.map((app) => {
              const isTargetDemo = app.isDemo;
              return (
                <tr
                  key={app.id}
                  className={`transition-colors ${
                    isTargetDemo
                      ? isAlarm
                        ? 'bg-red-950/20 hover:bg-red-950/30'
                        : 'bg-blue-950/15 hover:bg-blue-950/25'
                      : 'hover:bg-slate-800/40'
                  }`}
                >
                  {/* ID */}
                  <td className="py-4 px-6 font-mono-data text-xs">
                    <span
                      className={`font-semibold ${
                        isTargetDemo
                          ? isAlarm
                            ? 'text-red-400'
                            : 'text-blue-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {app.applicantId}
                    </span>
                  </td>

                  {/* Name & Role */}
                  <td className="py-4 px-6">
                    <div className="font-semibold text-slate-100 flex items-center gap-2">
                      <span>{app.name}</span>
                      {isTargetDemo && (
                        <span className="px-2 py-0.5 text-[9px] font-mono-data font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/30 rounded">
                          Caso Demostrativo
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{app.role}</div>
                  </td>

                  {/* Amount */}
                  <td className="py-4 px-6">
                    <div className="font-semibold text-slate-100">
                      ${app.amount.toLocaleString()} {app.currency}
                    </div>
                    <div className="text-[11px] text-slate-400">Microcrédito Flex</div>
                  </td>

                  {/* Risk Category */}
                  <td className="py-4 px-6">
                    {app.riskCategory === 'Crítico' ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/30">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Crítico (Fan-In)
                      </span>
                    ) : app.riskCategory === 'Medio' ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                        <Clock className="w-3.5 h-3.5" />
                        Medio (Freelance)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/25">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                        Bajo
                      </span>
                    )}
                  </td>

                  {/* Dual Engine Status */}
                  <td className="py-4 px-6">
                    {app.status === 'Bloqueado' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono-data bg-red-950/60 text-red-300 border border-red-700/60 font-semibold alert-pulse">
                        <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                        BLOQUEADO (AML)
                      </span>
                    ) : app.status === 'Aprobado' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono-data bg-emerald-950/60 text-emerald-300 border border-emerald-700/60 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        APROBADO
                      </span>
                    ) : (
                      <span
                        className={`inline-block px-2.5 py-1 rounded text-xs font-mono-data ${
                          isTargetDemo
                            ? 'bg-blue-950/60 text-blue-300 border border-blue-800/60 font-medium'
                            : 'bg-slate-900 text-slate-300 border border-slate-800'
                        }`}
                      >
                        {app.status}
                      </span>
                    )}
                  </td>

                  {/* Action Button for all applicants */}
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() => onSelectApplicant(app)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        app.status === 'Bloqueado'
                          ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm'
                          : app.status === 'Aprobado'
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                          : 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm hover:-translate-y-0.5'
                      }`}
                    >
                      <span>
                        {app.status === 'Bloqueado'
                          ? 'Ver Bloqueo AML'
                          : app.status === 'Aprobado'
                          ? 'Ver Dictamen'
                          : 'Auditar Perfil'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Clean Desaturated Table Footer (secondary technical line moved to Profile Popover) */}
      <div className="p-4 px-6 bg-[#0b1120] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <span>Mostrando {filteredApplicants.length} solicitudes activas en la cola</span>
        <span className="text-[11px] text-slate-500">
          Telemetría y estado de Open Finance disponibles en el panel de perfil
        </span>
      </div>
    </div>
  );
};
