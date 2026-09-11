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

  

  const sha256Hex = async (input: string) => {
    try {
      const data = new TextEncoder().encode(input);
      const hash = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hash))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch (e) {
      return '';
    }
  };

  const buildPrintableHTML = (auditHash: string) => {
    const name = applicant?.name || 'Usuario Demo (Gig Worker)';
    const applicantId = applicant?.applicantId || '#REQ-902';
    const token = applicant?.network?.nodes?.[0]?.tokenHash || '0x7f2a9c41b80d3e5f2a11b98c7634f19a008c1';
    const score = applicant?.metrics?.gigScore || 780;
    const scoreStatus = applicant?.metrics?.scoreStatus || 'Capacidad Aprobada (Grado A+)';
    const amount = applicant?.amount ? `${applicant.amount.toLocaleString()} ${applicant.currency}` : '85,000 MXN';
    const date = new Date().toLocaleString('es-MX', { dateStyle: 'full', timeStyle: 'medium' });

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>Acta ROS - ${applicantId}</title>
<style>
  body{font-family: Arial, Helvetica, sans-serif;color:#0b1220;background:white;padding:24px}
  .header{border-bottom:4px solid #c53030;padding-bottom:12px;margin-bottom:18px}
  h1{font-size:18px;margin:0;color:#1f2937}
  .muted{color:#6b7280;font-size:12px}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
  .box{border:1px solid #e5e7eb;padding:12px;border-radius:6px}
  .danger{background:#fff7f7;border-left:4px solid #f87171;padding:12px}
  .footer{margin-top:20px;font-size:12px;color:#374151}
  @media print{body{padding:8mm} .no-print{display:none}}
</style>
</head>
<body>
  <div class="header">
    <h1>TRUSTGRAPH OS — REPORTE DE OPERACIÓN SOSPECHOSA (ROS)</h1>
    <div class="muted">Folio: TG-AML-902-X • Emitido: ${date}</div>
  </div>

  <div class="grid">
    <div class="box">
      <div class="muted">Sujeto auditado</div>
      <div style="font-weight:700;margin-top:6px">${name}</div>
      <div class="muted" style="margin-top:6px">ID: ${applicantId}</div>
    </div>
    <div class="box">
      <div class="muted">Token destino</div>
      <div style="font-family:monospace;margin-top:6px;word-break:break-all">${token}</div>
    </div>
    <div class="box">
      <div class="muted">Score cuantitativo previo</div>
      <div style="margin-top:6px">${score} pts — ${scoreStatus}</div>
    </div>
    <div class="box">
      <div class="muted">Monto en riesgo</div>
      <div style="margin-top:6px;font-weight:700">${amount}</div>
    </div>
  </div>

  <div class="danger" style="margin-top:18px">
    <strong>RESOLUCIÓN: DENEGADO / CORTOCIRCUITO AML</strong>
    <p style="margin:6px 0 0 0">El sistema ha detectado un patrón Fan-In de Alta Densidad con convergencia de cuentas puente no verificadas. Se anula la autorización de crédito y se genera este acta ROS para efectos regulatorios.</p>
  </div>

  <div style="margin-top:16px">
    <div class="muted">Evidencia topológica (resumen)</div>
    <ul>
      <li>Patrón: FAN-IN de Alta Densidad</li>
      <li>Volumen detectado: $98,000 MXN</li>
      <li>Nodos puente implicados: 3</li>
    </ul>
  </div>

  <div class="footer">
    <div><strong>Analista:</strong> analista.riesgo@banco.com</div>
    <div style="margin-top:6px"><strong>Hash de auditoría (SHA-256):</strong> ${auditHash}</div>
  </div>

  <div class="no-print" style="margin-top:18px">
    <button onclick="window.print()" style="padding:8px 12px;border-radius:6px;background:#111827;color:white;border:none">Imprimir / Guardar PDF</button>
  </div>
</body>
</html>`;
  };

  const handlePrint = async () => {
    const base = `${applicant?.applicantId || '#REQ-902'}|${applicant?.name || ''}|${Date.now()}`;
    const auditHash = await sha256Hex(base);
    const html = buildPrintableHTML(auditHash);

    // Use a Blob URL to reliably open the HTML in a new tab/window
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const w = window.open(url, '_blank', 'noopener,noreferrer');
    if (!w) {
      // Fallback: try writing directly
      const w2 = window.open('', '_blank', 'noopener,noreferrer');
      if (!w2) return;
      w2.document.open();
      w2.document.write(html);
      w2.document.close();
      w2.focus();
      setTimeout(() => { try { w2.print(); } catch (e) {} }, 500);
      return;
    }

    // Poll until the document is ready, then trigger print and revoke URL
    const timer = setInterval(() => {
      try {
        if (w.document && w.document.readyState === 'complete') {
          clearInterval(timer);
          try {
            w.focus();
            w.print();
          } catch (e) {
            // ignore
          }
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      } catch (e) {
        // cross-window access might fail initially; ignore and keep polling
      }
    }, 200);
  };

  const handleExportXML = async () => {
    const auditBase = `${applicant?.applicantId || '#REQ-902'}|${applicant?.name || ''}|${new Date().toISOString()}`;
    const auditHash = await sha256Hex(auditBase);

    const finalVerdict = applicant?.status === 'Bloqueado' ? 'SHORT_CIRCUIT_AML' : applicant?.status === 'Aprobado' ? 'APPROVED' : 'UNDER_REVIEW';
    const resolution = applicant?.status === 'Bloqueado' ? 'DENEGADO' : applicant?.status === 'Aprobado' ? 'APROBADO' : 'EN_REVISION';

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<IncidentReport>\n  <Folio>TG-AML-902-X</Folio>\n  <Timestamp>${new Date().toISOString()}</Timestamp>\n  <Applicant>\n    <ID>${applicant?.applicantId || '#REQ-902'}</ID>\n    <Name>${applicant?.name || 'Usuario Demo'}</Name>\n    <Amount>${applicant?.amount || 85000}</Amount>\n    <Currency>${applicant?.currency || 'MXN'}</Currency>\n  </Applicant>\n  <Metrics>\n    <InitialGigScore>${applicant?.metrics?.gigScore || 780}</InitialGigScore>\n    <InitialScoreStatus>${applicant?.metrics?.scoreStatus || 'Capacidad Aprobada'}</InitialScoreStatus>\n  </Metrics>\n  <Topology>\n    <Pattern>FAN_IN_ALTA_DENSIDAD</Pattern>\n    <DetectedVolume>98000</DetectedVolume>\n  </Topology>\n  <FinalVerdict>${finalVerdict}</FinalVerdict>\n  <Resolution>${resolution}</Resolution>\n  <Analyst>analista.riesgo@banco.com</Analyst>\n  <AuditHash>${auditHash}</AuditHash>\n</IncidentReport>`;

    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${applicant?.applicantId || 'TG-AML'}-ROS.xml`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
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

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-[#1e293b] border border-slate-700 text-slate-200 hover:text-white hover:border-blue-500 transition-colors flex items-center gap-2 text-xs font-semibold cursor-pointer"
          >
            <Printer className="w-4 h-4 text-blue-400" />
            <span>Imprimir / Exportar Acta ROS</span>
          </button>

          <button
            onClick={handleExportXML}
            className="px-3 py-2 rounded-xl bg-[#0b1220] border border-slate-700 text-slate-200 hover:text-white hover:border-emerald-500 transition-colors flex items-center gap-2 text-xs font-semibold cursor-pointer"
          >
            <FileWarning className="w-4 h-4 text-emerald-300" />
            <span>Exportar XML (ROS)</span>
          </button>
        </div>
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
