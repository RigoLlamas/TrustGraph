import React from 'react';
import { Clock3, ShieldCheck, ShieldAlert, Activity, ArrowRight } from 'lucide-react';
import { Applicant, CaseEvaluationEntry, EvaluationCaseScenario } from '../../types';

interface EvaluationHistoryPanelProps {
  history: CaseEvaluationEntry[];
  selectedApplicant: Applicant;
  scenarios: EvaluationCaseScenario[];
}

const verdictStyles: Record<string, string> = {
  APPROVED: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30',
  DENIED: 'bg-red-500/10 text-red-300 border border-red-500/30',
  UNDER_REVIEW: 'bg-amber-500/10 text-amber-300 border border-amber-500/30',
  SHORT_CIRCUIT_AML: 'bg-rose-500/10 text-rose-300 border border-rose-500/30',
};

export const EvaluationHistoryPanel: React.FC<EvaluationHistoryPanelProps> = ({
  history,
  selectedApplicant,
  scenarios,
}) => {
  const relevantHistory = history
    .filter((entry) => entry.applicantId === selectedApplicant.applicantId)
    .slice(0, 5);

  return (
    <div className="mt-8 bg-[#0f172a] border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
      <div className="p-6 border-b border-slate-800 flex flex-col xl:flex-row justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">
              Historial completo de evaluaciones por caso
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Registro cronológico de decisiones, anomalías y veredictos por expediente.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-slate-200">
            Caso activo: {selectedApplicant.applicantId}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-800 text-blue-200">
            {history.length} registros totales
          </span>
        </div>
      </div>

      <div className="p-6 grid xl:grid-cols-[1.3fr_0.7fr] gap-6">
        <div>
          <div className="space-y-4">
            {relevantHistory.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-5 text-sm text-slate-400">
                Aún no hay evaluaciones registradas para este caso.
              </div>
            ) : (
              relevantHistory.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono-data uppercase text-slate-400">
                          {entry.scenario}
                        </span>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${verdictStyles[entry.verdict]}`}>
                          {entry.verdict === 'SHORT_CIRCUIT_AML' ? 'SHORT CIRCUIT AML' : entry.verdict}
                        </span>
                      </div>
                      <div className="mt-2 text-sm text-slate-200">{entry.summary}</div>
                    </div>
                    <div className="text-right text-xs text-slate-400">
                      <div className="font-mono-data text-blue-300">{entry.score} pts</div>
                      <div className="mt-1 flex items-center gap-1 justify-end">
                        <Clock3 className="w-3.5 h-3.5" />
                        {new Date(entry.timestamp).toLocaleString('es-MX', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid sm:grid-cols-3 gap-3 text-xs text-slate-300">
                    <div className="rounded-xl bg-slate-900/70 p-2 border border-slate-800">
                      <div className="text-slate-400">Patrón</div>
                      <div className="mt-1 font-medium text-slate-100">{entry.pattern}</div>
                    </div>
                    <div className="rounded-xl bg-slate-900/70 p-2 border border-slate-800">
                      <div className="text-slate-400">Riesgo</div>
                      <div className="mt-1 font-medium text-slate-100">{entry.riskCategory}</div>
                    </div>
                    <div className="rounded-xl bg-slate-900/70 p-2 border border-slate-800">
                      <div className="text-slate-400">Analista</div>
                      <div className="mt-1 font-medium text-slate-100">{entry.analyst}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Casos de prueba</h3>
            </div>

            <div className="space-y-3">
              {scenarios.map((scenario) => (
                <div
                  key={scenario.id}
                  className="rounded-xl border border-slate-800 bg-[#0b1120] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-100">{scenario.name}</span>
                    <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {scenario.expectedVerdict}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                    {scenario.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-blue-950/30 to-slate-950 p-4">
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <h3 className="text-sm font-semibold text-white">Riesgo operativo</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              El historial es útil para validar la consistencia del motor, construir la narrativa del demo y preparar la auditoría final ante el comité o el equipo técnico.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-blue-300">
              <ArrowRight className="w-3.5 h-3.5" />
              Preparado para presentación y análisis de caso.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
