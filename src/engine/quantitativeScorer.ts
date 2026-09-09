import { OpenFinanceMetrics, ScoreCalculationResult } from '../types';

/**
 * Motor Cuantitativo (Gig Score Engine)
 * Implementa las fórmulas matemáticas de la sección 4.1 del README:
 * 1. Capacidad de Ahorro y Flujo Neto: I_net = Ingreso Promedio Mensual - Gastos Operativos
 * 2. Índice de Volatilidad de Ingresos: V_f = (sigma / mu) * 100
 * 3. Diversidad de Fuentes Pagadoras: D_p
 * 4. Ratio Deuda / Capacidad de Pago: DTI = (Compromisos Mensuales / Ingreso Promedio) * 100
 */
export function calculateGigScore(
  metrics: OpenFinanceMetrics,
  biweeklyDeposits?: number[]
): ScoreCalculationResult {
  const {
    averageIncome,
    averageExpenses,
    incomeSourcesCount,
    debtToIncomeRatio,
    declaredPlatforms,
  } = metrics;

  // 1. Flujo Neto Mensual (I_net)
  const netIncome = Math.max(0, averageIncome - averageExpenses);
  const netMargin = averageIncome > 0 ? netIncome / averageIncome : 0;

  // 2. Índice de Volatilidad (V_f)
  let volatility = metrics.volatilityRate;
  if (biweeklyDeposits && biweeklyDeposits.length > 1) {
    const mean =
      biweeklyDeposits.reduce((acc, val) => acc + val, 0) /
      biweeklyDeposits.length;
    if (mean > 0) {
      const variance =
        biweeklyDeposits.reduce(
          (acc, val) => acc + Math.pow(val - mean, 2),
          0
        ) / biweeklyDeposits.length;
      const stdDev = Math.sqrt(variance);
      volatility = Number(((stdDev / mean) * 100).toFixed(1));
    }
  }

  // 3. Diversidad de Pagadores (D_p)
  const platformCount = Math.max(
    incomeSourcesCount,
    declaredPlatforms.length
  );
  // Ponderación: 1 plataforma = 0.4, 2 = 0.7, 3 = 0.9, >=4 = 1.0
  const diversityFactor = Math.min(1.0, 0.3 + platformCount * 0.2);

  // 4. Puntuación Normalizada (300 a 850 puntos)
  // Base: 300
  // Puntos disponibles: 550
  // - Margen de flujo neto (hasta 200 pts)
  const netIncomePoints = Math.min(200, Math.round(netMargin * 250));

  // - Baja volatilidad (hasta 150 pts): Menos de 15% es excelente, > 40% penaliza
  let volatilityPoints = 0;
  if (volatility <= 12) {
    volatilityPoints = 150;
  } else if (volatility <= 20) {
    volatilityPoints = 120;
  } else if (volatility <= 30) {
    volatilityPoints = 80;
  } else {
    volatilityPoints = Math.max(0, 150 - Math.round(volatility * 3));
  }

  // - Diversidad de fuentes (hasta 110 pts)
  const diversityPoints = Math.round(diversityFactor * 110);

  // - Ratio DTI (hasta 90 pts): < 25% óptimo, > 50% penaliza
  let dtiPoints = 0;
  if (debtToIncomeRatio <= 25) {
    dtiPoints = 90;
  } else if (debtToIncomeRatio <= 35) {
    dtiPoints = 70;
  } else if (debtToIncomeRatio <= 50) {
    dtiPoints = 40;
  } else {
    dtiPoints = Math.max(0, 90 - Math.round((debtToIncomeRatio - 50) * 3));
  }

  const calculatedScore = Math.min(
    850,
    Math.max(300, 300 + netIncomePoints + volatilityPoints + diversityPoints + dtiPoints)
  );

  // Clasificación por grado
  let grade: ScoreCalculationResult['grade'] = 'C';
  let status = 'Riesgo Moderado';
  if (calculatedScore >= 760) {
    grade = 'A+';
    status = 'Capacidad Aprobada (Grado A+)';
  } else if (calculatedScore >= 700) {
    grade = 'A';
    status = 'Capacidad Aprobada (Grado A)';
  } else if (calculatedScore >= 640) {
    grade = 'B';
    status = 'Aprobación Condicionada (Grado B)';
  } else if (calculatedScore >= 580) {
    grade = 'C';
    status = 'En Observación (Grado C)';
  } else if (calculatedScore >= 500) {
    grade = 'D';
    status = 'Riesgo Alto (Grado D)';
  } else {
    grade = 'F';
    status = 'Denegado por Capacidad (Grado F)';
  }

  // Límite recomendado: ~3x a 4x de capacidad de ahorro neta mensual
  const recommendedLimit = Math.round((netIncome * 3.5) / 1000) * 1000;

  return {
    score: calculatedScore,
    grade,
    netIncome,
    volatilityRate: volatility,
    dtiRatio: debtToIncomeRatio,
    payerDiversityScore: Math.round(diversityFactor * 100),
    recommendedLimit: Math.max(5000, recommendedLimit),
    status,
  };
}
