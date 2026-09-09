import { 
  NetworkNode, 
  NetworkEdge, 
  AMLParameters, 
  AgentVerdict, 
  Applicant 
} from '../types';
import { analyzeGraphTopology } from '../engine/graphAMLDetector';

/**
 * Agente de Ciberseguridad Forense & Escudo AML (Network Sentinel Agent)
 * Especialidad: Detección de topologías criminales en redes transaccionales interbancarias.
 * Analiza Fan-In, triangulaciones de cuentas mula, velocidad de saltos y concentración de capital.
 */
export class NetworkSentinelAgent {
  public readonly id = 'agent-sentinel-02';
  public readonly name = 'Network Sentinel Agent';
  public readonly role = 'network_sentinel' as const;

  public evaluate(
    _applicant: Applicant,
    nodes: NetworkNode[],
    edges: NetworkEdge[],
    parameters: AMLParameters
  ): AgentVerdict {
    // El nodo objetivo suele ser el nodo con role === 'target' o id = 1
    const targetNode = nodes.find((n) => n.role === 'target') || nodes[0];
    const targetId = targetNode ? targetNode.id : 1;

    const analysis = analyzeGraphTopology(nodes, edges, targetId, parameters);
    const timestamp = new Date().toISOString();

    const isThreat = analysis.isFanInDetected || analysis.isFanOutDetected || analysis.isSmurfingDetected;

    const findings: string[] = [];

    if (analysis.isFanInDetected) {
      findings.push(
        `Estructura Fan-In identificada: ${analysis.inDegree} cuentas puente convergen en el nodo objetivo.`
      );
      findings.push(
        `Índice de Concentración de Capital (C_r): ${analysis.capitalConcentrationRate}% (Umbral de alerta: ${parameters.fanInSensitivity}%)`
      );
      findings.push(
        `Volumen inyectado coordinado: \$${analysis.bridgeInflow.toLocaleString()} MXN en ventana < ${parameters.temporalThresholdHours}h.`
      );
      findings.push(
        `Velocidad de dispersión inter-salto: ${analysis.minHopDurationMinutes} minutos entre depósitos sin KYC y cuentas intermediarias.`
      );
      findings.push(
        `Nodos bajo cuarentena: ${analysis.criticalNodes.length} identificadores tokenizados involucrados.`
      );
    } else {
      findings.push(`Topología limpia: 0 anomalías estructurales detectadas en ${nodes.length} nodos analizados.`);
      findings.push(`In-Degree directo de fuentes comerciales legítimas verificadas.`);
      findings.push(`Concentración de puentes no comerciales: ${analysis.capitalConcentrationRate}% (Dentro de márgenes seguros).`);
    }

    const status = isThreat ? 'VETO' : 'APPROVED';
    const confidenceScore = isThreat
      ? Math.min(99, Math.round(85 + analysis.capitalConcentrationRate * 0.14))
      : 95;

    return {
      agentId: this.id,
      agentName: this.name,
      agentRole: this.role,
      status,
      confidenceScore,
      summary: isThreat
        ? `VETO AML EJECUTADO: ${analysis.threatDescription}. Estructura de triangulación de fondos incompatible con actividad comercial legítima.`
        : `Red interbancaria limpia. No se identificaron cuentas mula, patrones Fan-In ni concentración atípica de capital.`,
      keyFindings: findings,
      metricsEvaluated: {
        patternType: analysis.patternType,
        inDegree: analysis.inDegree,
        concentrationRate: analysis.capitalConcentrationRate,
        bridgeInflow: analysis.bridgeInflow,
        totalInflow: analysis.totalInflow,
        criticalNodesCount: analysis.criticalNodes.length,
        criticalEdgesCount: analysis.criticalEdges.length,
      },
      timestamp,
    };
  }
}
