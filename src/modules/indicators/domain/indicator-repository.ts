import type { IndicatorReport } from "@/modules/indicators/domain/indicator-report";

/** Período de los indicadores, con fechas en formato AAAA-MM-DD. */
export interface IndicatorQuery {
  readonly dateFrom?: string;
  readonly dateTo?: string;
}

/** Puerto de acceso a los indicadores. */
export interface IndicatorRepository {
  getReport(query: IndicatorQuery): Promise<IndicatorReport>;
}
