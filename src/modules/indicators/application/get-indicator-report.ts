import type { IndicatorReport } from "@/modules/indicators/domain/indicator-report";
import type { IndicatorQuery, IndicatorRepository } from "@/modules/indicators/domain/indicator-repository";

/** Consulta los indicadores de los tickets. */
export class GetIndicatorReport {
  constructor(private readonly repository: IndicatorRepository) {}

  /** Devuelve los indicadores del período solicitado. */
  execute(query: IndicatorQuery): Promise<IndicatorReport> {
    return this.repository.getReport(query);
  }
}
