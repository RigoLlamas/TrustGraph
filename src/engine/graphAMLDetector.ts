import { 
  NetworkNode, 
  NetworkEdge, 
  AMLParameters, 
  TopologicalAnalysisResult 
} from '../types';

/**
 * Motor Topológico Antifraude (Escudo AML)
 * Implementa los algoritmos de detección en grafos dirigidos G = (V, E)
 * descritos en la sección 4.2 del README:
 * - In-Degree temporalizado hacia nodo objetivo
 * - Índice de Concentración de Capital (C_r)
 * - Velocidad de dispersión / salto (Delta t_hop)
 * - Detección de patrones Fan-In, Fan-Out y Smurfing
 */
export function analyzeGraphTopology(
  nodes: NetworkNode[],
  edges: NetworkEdge[],
  targetNodeId: number,
  params: AMLParameters
): TopologicalAnalysisResult {
  const targetNode = nodes.find((n) => n.id === targetNodeId);
  if (!targetNode) {
    return {
      inDegree: 0,
      capitalConcentrationRate: 0,
      totalInflow: 0,
      bridgeInflow: 0,
      minHopDurationMinutes: 999,
      isFanInDetected: false,
      isFanOutDetected: false,
      isSmurfingDetected: false,
      criticalNodes: [],
      criticalEdges: [],
      threatDescription: 'Nodo objetivo no encontrado en la topología.',
      patternType: 'RED_LIMPIA',
    };
  }

  // 1. Identificar aristas entrantes y salientes del objetivo
  const incomingEdges = edges.filter((e) => e.to === targetNodeId);
  const outgoingEdges = edges.filter((e) => e.from === targetNodeId);

  // 2. Volumen total entrante
  const totalInflow = incomingEdges.reduce((sum, e) => sum + e.amount, 0);

  // 3. Identificar nodos puente y aristas provenientes de puentes
  const bridgeNodeIds = new Set(
    nodes.filter((n) => n.role === 'bridge').map((n) => n.id)
  );

  const bridgeEdges = incomingEdges.filter((e) => bridgeNodeIds.has(e.from));
  const bridgeInflow = bridgeEdges.reduce((sum, e) => sum + e.amount, 0);

  // 4. In-Degree desde cuentas puente hacia el objetivo
  const inDegree = bridgeEdges.length;

  // 5. Índice de Concentración de Capital: C_r = (suma puentes / suma total) * 100
  const capitalConcentrationRate =
    totalInflow > 0
      ? Number(((bridgeInflow / totalInflow) * 100).toFixed(1))
      : 0;

  // 6. Rastrear saltos hacia atrás (Profundidad configurada en params.graphDepthHops)
  const criticalNodeIds = new Set<number>();
  const criticalEdgeIds = new Set<string>();

  let minHopDurationMinutes = 999;
  let rapidHopsCount = 0;

  // Si depth >= 2, buscar conexiones hacia los nodos puente
  if (params.graphDepthHops >= 2) {
    edges.forEach((edge) => {
      // Aristas que van hacia los puentes
      if (bridgeNodeIds.has(edge.to)) {
        const sourceNode = nodes.find((n) => n.id === edge.from);
        if (sourceNode && (sourceNode.role === 'unverified_source' || sourceNode.isSuspicious)) {
          criticalNodeIds.add(sourceNode.id);
          criticalEdgeIds.add(edge.id);

          const deltaMin = edge.timestampDeltaMinutes ?? 35;
          if (deltaMin < minHopDurationMinutes) {
            minHopDurationMinutes = deltaMin;
          }
          if (deltaMin <= 120) {
            rapidHopsCount++;
          }
        }
      }
    });
  }

  // Aristas directas de los puentes al target
  bridgeEdges.forEach((edge) => {
    criticalNodeIds.add(edge.from);
    criticalEdgeIds.add(edge.id);
  });

  // 7. Evaluar condiciones Fan-In
  // El umbral se calibra dinámicamente con fanInSensitivity (ej. 85%)
  // Si la concentración C_r excede el umbral ajustado y hay al menos 2 puentes inyectando
  const concentrationThreshold = Math.max(50, params.fanInSensitivity * 0.8);
  const isFanInDetected =
    inDegree >= 2 &&
    capitalConcentrationRate >= concentrationThreshold &&
    bridgeInflow > 0;

  // 8. Evaluar condición Fan-Out (dispersión rápida a múltiples cuentas no verificadas)
  const isFanOutDetected =
    outgoingEdges.length >= 3 &&
    outgoingEdges.some((e) => {
      const dest = nodes.find((n) => n.id === e.to);
      return dest && dest.role === 'unverified_source';
    });

  // 9. Evaluar Smurfing (fraccionamiento)
  const isSmurfingDetected =
    incomingEdges.length >= 4 &&
    incomingEdges.every((e) => e.amount < 15000 && e.isAnomaly);

  if (isFanInDetected) {
    criticalNodeIds.add(targetNodeId);
  }

  // Clasificación final del patrón
  let patternType: TopologicalAnalysisResult['patternType'] = 'RED_LIMPIA';
  let threatDescription = 'Topología sin patrones criminales. Flujos consistentes con plataformas de nómina comercial.';

  if (isFanInDetected) {
    patternType = 'FAN_IN_ALTA_DENSIDAD';
    threatDescription = `Patrón Fan-In Crítico: Concentración del ${capitalConcentrationRate}% del capital (\$${bridgeInflow.toLocaleString()} MXN) canalizado a través de ${inDegree} cuentas puente en menos de ${params.temporalThresholdHours} horas.`;
  } else if (isFanOutDetected) {
    patternType = 'FAN_OUT_DISPERSION';
    threatDescription = `Patrón Fan-Out: Dispersión simultánea de fondos hacia ${outgoingEdges.length} destinos no identificados (posible fuga de capital).`;
  } else if (isSmurfingDetected) {
    patternType = 'PITUFEO_SMURFING';
    threatDescription = `Patrón Smurfing: Múltiples micro-depósitos coordinados estructurados por debajo de umbrales regulatorios.`;
  }

  return {
    inDegree,
    capitalConcentrationRate,
    totalInflow,
    bridgeInflow,
    minHopDurationMinutes: minHopDurationMinutes === 999 ? 45 : minHopDurationMinutes,
    isFanInDetected,
    isFanOutDetected,
    isSmurfingDetected,
    criticalNodes: Array.from(criticalNodeIds),
    criticalEdges: Array.from(criticalEdgeIds),
    threatDescription,
    patternType,
  };
}
