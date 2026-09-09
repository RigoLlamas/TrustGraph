import { OpenFinanceMetrics, AgentVerdict, Applicant } from '../types';
import { calculateGigScore } from '../engine/quantitativeScorer';

/**
 * Agente de Inclusión Crediticia (Gig Underwriter Agent)
 * Especialidad: Capacidad de pago no tradicional de la Gig Economy.
 * Analiza volatilidad de ingresos, margen neto y diversidad de fuentes en Open Finance.
 */
export class GigUnderwriterAgent {
  public readonly id = 'agent-underwriter-01';
  public readonly name = 'Gig Underwriter Agent';
  public readonly role = 'underwriter' as const;

  public evaluate(applicant: Applicant, metrics: OpenFinanceMetrics): AgentVerdict {
    const calculation = calculateGigScore(metrics, applicant.biweeklyDeposits);
    const timestamp = new Date().toISOString();

    const isApproved = calculation.score >= 640;
    const confidence = Math.min(
      98,
      Math.round(70 + (calculation.payerDiversityScore / 100) * 18 + (100 - calculation.volatilityRate) * 0.1)
    );

    const findings: string[] = [
      `Capacidad neta mensual: \$${calculation.netIncome.toLocaleString()} MXN (Margen operativo: ${(
        (calculation.netIncome / metrics.averageIncome) *
        100
      ).toFixed(1)}%)`,
      `Índice de volatilidad de flujo: ${calculation.volatilityRate}% (${
        calculation.volatilityRate < 15 ? 'Excelente predictibilidad' : 'Volatilidad moderada'
      })`,
      `Diversidad de ingresos: ${metrics.declaredPlatforms.length} pagadores independientes verificados (${metrics.declaredPlatforms.join(', ')})`,
      `Ratio Deuda/Ingreso (DTI): ${metrics.debtToIncomeRatio}% (Umbral prudencial < 35%)`,
      `Límite de crédito sugerido: \$${calculation.recommendedLimit.toLocaleString()} MXN`,
    ];

    return {
      agentId: this.id,
      agentName: this.name,
      agentRole: this.role,
      status: isApproved ? 'APPROVED' : 'FLAGGED',
      confidenceScore: confidence,
      summary: isApproved
        ? `Aprobación crediticia recomendada. Gig Score: ${calculation.score} pts (${calculation.grade}). Flujo recurrente sólido para respaldar microcrédito de \$${applicant.amount.toLocaleString()} ${applicant.currency}.`
        : `Riesgo cuantitativo elevado. Gig Score insuficiente (${calculation.score} pts). Capacidad de pago comprometida por alta volatilidad o sobreendeudamiento.`,
      keyFindings: findings,
      metricsEvaluated: {
        score: calculation.score,
        grade: calculation.grade,
        netIncome: calculation.netIncome,
        volatility: calculation.volatilityRate,
        dti: calculation.dtiRatio,
        recommendedLimit: calculation.recommendedLimit,
      },
      timestamp,
    };
  }
}
