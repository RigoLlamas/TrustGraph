import React from 'react';
import { 
  FileWarning, 
  Printer, 
  ArrowLeft, 
  Lock,
  AlertTriangle
} from 'lucide-react';
import { IncidentReportData, Applicant } from '../../types';

interface AMLIncidentReportProps {
  onBackToDashboard: () => void;
  applicant?: Applicant;
  reportData?: IncidentReportData;
}

export const AMLIncidentReport: React.FC<AMLIncidentReportProps> = ({
  onBackToDashboard,
  applicant,
}) => {
  const currentDate = new Date().toLocaleString('es-MX', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-fadeIn">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToDashboard}
          className="px-3.5 py-2 rounded-xl bg-[#0f172a] border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 transition-colors flex items-center gap-2 text-xs font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Panel de Monitoreo</span>
        </button>

        <button
          onClick={handlePrint}
          className="px-4 py-2 rounded-xl bg-[#1e293b] border border-slate-700 text-slate-200 hover:text-white hover:border-blue-500 transition-colors flex items-center gap-2 text-xs font-semibold cursor-pointer"
        >
          <Printer className="w-4 h-4 text-blue-400" />
          <span>Imprimir / Exportar Acta ROS</span>
        </button>
      </div>

      {/* Main Official Incident Sheet */}
      <div className="bg-[#0b1120] border-2 border-red-500 rounded-2xl p-8 shadow-neon-danger relative overflow-hidden font-mono-data text-slate-300">
        {/* Top Watermark */}
        <div className="absolute top-4 right-4 text-right opacity-40">
          <div className="text-[10px] text-red-400 font-bold">ZERO-TRUST ENCLAVE</div>
          <div className="text-[9px] text-slate-500">DIGITALLY SIGNED AML AUDIT</div>
        </div>

        {/* Title Header */}
        <div className="border-b border-red-500/40 pb-5 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-red-950/50 border border-red-500/50 text-red-400">
              <FileWarning className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide">
                TRUSTGRAPH OS // REPORTE DE INCIDENCIA AML
              </h2>
              <p className="text-xs text-red-400 mt-0.5">
                FOLIO OFICIAL: TG-AML-902-X // ACCIÓN EJECUTADA: CRÉDITO BLOQUEADO
              </p>
            </div>
          </div>
          <div className="text-xs text-slate-400 mt-2">
            Fecha de emisión: <span className="text-slate-200">{currentDate}</span>
          </div>
        </div>

        {/* Case Metadata Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#070b14] p-4 rounded-xl border border-slate-800 mb-6 text-xs">
          <div>
            <span className="text-slate-500 block mb-0.5">SUJETO AUDITADO:</span>
            <span className="text-white font-bold">{applicant?.name || 'Usuario Demo (Gig Worker)'}</span>
            <span className="text-slate-400 block text-[11px]">ID Solicitud: {applicant?.applicantId || '#REQ-902'}</span>
          </div>
          <div>
            <span className="text-slate-500 block mb-0.5">TOKEN CRIPTOGRÁFICO DESTINO:</span>
            <span className="text-blue-400 font-mono-data text-[11px] block break-all font-semibold">
              {applicant?.network?.nodes[0]?.tokenHash || '0x7f2a9c41b80d3e5f2a11b98c7634f19a008c1'}
            </span>
          </div>
          <div>
            <span className="text-slate-500 block mb-0.5">SCORE CUANTITATIVO PREVIO:</span>
            <span className="text-slate-300">
              {applicant?.metrics?.gigScore || 780} pts ({applicant?.metrics?.scoreStatus ? applicant.metrics.scoreStatus.split(' ')[2] || 'Grado A+' : 'Grado A+'}){' '}
              <strong className="text-red-400">[IGNORADO POR CORTOCIRCUITO]</strong>
            </span>
          </div>
          <div>
            <span className="text-slate-500 block mb-0.5">MONTO EN RIESGO:</span>
            <span className="text-white font-bold">${(applicant?.amount || 85000).toLocaleString()} {applicant?.currency || 'MXN'}</span>
          </div>
        </div>

        {/* Threat Topological Details */}
        <div className="mb-6 space-y-3 text-xs leading-relaxed">
          <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span>Evidencia Topológica del Ataque:</span>
          </h3>

          <ul className="space-y-2.5 pl-4 border-l-2 border-red-500/40">
            <li>
              <strong className="text-slate-100">Patrón de Red: </strong>
              Se identificó una estructura dirigida clasificada como{' '}
              <span className="text-red-400 font-bold">"FAN-IN de Alta Densidad"</span>.
            </li>
            <li>
              <strong className="text-slate-100">Cuentas Mula (Puentes): </strong>
              Tres nodos puente intermedios (
              <span className="text-amber-400">0x3d91...e4b</span>,{' '}
              <span className="text-amber-400">0x8b12...a90</span>,{' '}
              <span className="text-amber-400">0x5f67...32c</span>) recibieron fondos casi simultáneos.
            </li>
            <li>
              <strong className="text-slate-100">Inyección Coordinada: </strong>
              Los fondos fueron concentrados en el nodo objetivo en una ventana temporal anormal (&lt; 24 horas)
              por un volumen total de $98,000 MXN, simulando ingresos legítimos de plataformas de reparto.
            </li>
            <li>
              <strong className="text-slate-100">Orígenes Externos: </strong>
              Los capitales provinieron de 3 orígenes externos sin verificación KYC (Exchanges P2P y corresponsales anónimos).
            </li>
          </ul>
        </div>

        {/* System Dictamen / Resolution Box */}
        <div className="bg-red-950/30 border-l-4 border-red-500 p-4 rounded-r-xl mb-6">
          <div className="text-xs font-bold text-red-300 uppercase tracking-wider mb-1">
            RESOLUCIÓN VINCULANTE DEL SISTEMA OPERATIVO:
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            La solicitud de crédito ha sido <strong>DENEGADA DE FORMA IRREVOCABLE</strong>. 
            El perfil ha sido incorporado a la lista negra interbancaria del consorcio financiero y 
            se ha generado el paquete de evidencia para emisión automática de un 
            <strong> Reporte de Operación Sospechosa (ROS)</strong> ante la autoridad reguladora financiera.
          </p>
        </div>

        {/* Signatures & Security Footer */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-400" />
            <span>Firma Criptográfica SHA-256: e8b9...7a4f910c</span>
          </div>

          <button
            onClick={onBackToDashboard}
            className="w-full sm:w-auto px-4 py-2 bg-[#0f172a] hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white rounded-xl transition-colors text-xs font-semibold cursor-pointer"
          >
            Cerrar Dictamen y Volver
          </button>
        </div>
      </div>
    </div>
  );
};
