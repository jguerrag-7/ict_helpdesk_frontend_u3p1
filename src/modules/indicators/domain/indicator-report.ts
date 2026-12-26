/** Indicadores de un grupo de tickets. Los promedios y porcentajes son null si no hay tickets resueltos. */
export interface IndicatorSummary {
  readonly total: number;
  readonly resolved: number;
  readonly averageResolutionHours: number | null;
  readonly slaCompliancePercentage: number | null;
}

/** Indicadores de una categoría o de un técnico. */
export interface IndicatorGroup extends IndicatorSummary {
  readonly id: number;
  readonly name: string;
}

/** Indicadores de los tickets creados en un período. */
export interface IndicatorReport extends IndicatorSummary {
  readonly dateFrom: string | null;
  readonly dateTo: string | null;
  readonly byCategory: IndicatorGroup[];
  readonly byTechnician: IndicatorGroup[];
}
