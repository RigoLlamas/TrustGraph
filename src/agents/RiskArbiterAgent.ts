import { 
  AgentVerdict, 
  CommitteeConsensus, 
  Applicant 
} from '../types';

/**
 * Agente Árbitro y Orquestador del Comité de Riesgos (Chief Risk Arbiter Agent)
 * Especialidad: Resolución de discrepancias entre agentes, ejecución de la
 * Lógica de Cortocircuito y gobernanza colegiada de decisiones crediticias.
 */
export class RiskArbiterAgent {
  public readonly id = 'agent-arbiter-04';
  public readonly name = 'Chief Risk Arbiter Agent';
  public readonly role = 'risk_arbiter' as const;

  public arbitrate(
    applicant: Applicant,
    underwriter: AgentVerdict,
    sentinel: AgentVerdict,
    zeroTrust: AgentVerdict
  ): CommitteeConsensus {
    const timestamp = new Date().toISOString();
    const agentVerdicts = [underwriter, sentinel, zeroTrust];

    // Regla Categórica: Jerarquía de Seguridad de Cortocircuito
    const isSentinelVeto = sentinel.status === 'VETO';
    const isZeroTrustIssue = zeroTrust.status === 'FLAGGED';
    const isUnderwriterApproved = underwriter.status === 'APPROVED';

    let overallVerdict: CommitteeConsensus['overallVerdict'] = 'UNDER_REVIEW';
    let arbiterRationale = '';
    let shortCircuitTriggered = false;

    if (isSentinelVeto) {
      // CORTOCIRCUITO ACTIVO: Anula la recomendación cuantitativa
      shortCircuitTriggered = true;
      overallVerdict = 'SHORT_CIRCUIT_AML';
      arbiterRationale = `CORTOCIRCUITO VINCULANTE: A pesar de que el Agente de Suscripción determinó solvencia financiera cuantitativa, el Agente Sentinel identificó una tipología estructural de lavado de dinero (Fan-In de Alta Densidad). En virtud de la política Zero-Human-Error, la capacidad crediticia queda irrevocable e inmediatamente ANULADA.`;
    } else if (isZeroTrustIssue) {
      overallVerdict = 'UNDER_REVIEW';
      arbiterRationale = `RETENCIÓN DE SEGURIDAD: El Agente Zero-Trust detectó potenciales anomalías en la desidentificación de datos. La solicitud pasa a cuarentena técnica preventiva.`;
    } else if (isUnderwriterApproved) {
      overallVerdict = 'APPROVED';
      arbiterRationale = `CONSENSO FAVORABLE DEL COMITÉ: Capacidad de flujo demostrada vía Open Finance (${underwriter.metricsEvaluated.grade}), red de transferencias limpia sin cuentas mula y cumplimiento estricto del enclave Zero-Trust. Aprobación concedida.`;
    } else {
      overallVerdict = 'DENIED';
      arbiterRationale = `DENEGACIÓN CUANTITATIVA: Red transaccional limpia, pero el solicitante no alcanza los umbrales mínimos de solvencia, margen neto o estabilidad de flujo para el monto requerido.`;
    }

    // Generar un hash de auditoría sintético determinista para el acta del comité
    const auditPayload = `${applicant.applicantId}:${overallVerdict}:${shortCircuitTriggered}:${timestamp}`;
    let hash = 0;
    for (let i = 0; i < auditPayload.length; i++) {
      hash = (hash << 5) - hash + auditPayload.charCodeAt(i);
      hash |= 0;
    }
    const auditHash = `0x${Math.abs(hash).toString(16).padStart(8, '0')}e91b4a7c0012ff`;

    return {
      overallVerdict,
      arbiterRationale,
      shortCircuitTriggered,
      agentVerdicts,
      auditHash,
      timestamp,
    };
  }
}
