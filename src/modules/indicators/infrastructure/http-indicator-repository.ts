import type { IndicatorGroup, IndicatorReport, IndicatorSummary } from "@/modules/indicators/domain/indicator-report";
import type { IndicatorQuery, IndicatorRepository } from "@/modules/indicators/domain/indicator-repository";
import type { AccessTokenProvider } from "@/modules/shared/application/access-token";
import type { HttpClient } from "@/modules/shared/infrastructure/http-client";

interface SummaryDto {
  total: number;
  resolved: number;
  average_resolution_hours: number | null;
  sla_compliance_percentage: number | null;
}

interface GroupDto extends SummaryDto {
  id: number;
  name: string;
}

interface ReportDto extends SummaryDto {
  date_from: string | null;
  date_to: string | null;
  by_category: GroupDto[];
  by_technician: GroupDto[];
}

/** Adaptador HTTP del puerto de indicadores. */
export class HttpIndicatorRepository implements IndicatorRepository {
  constructor(
    private readonly http: HttpClient,
    private readonly accessToken: AccessTokenProvider,
  ) {}

  async getReport(query: IndicatorQuery): Promise<IndicatorReport> {
    const dto = await this.http.request<ReportDto>({
      path: "/api/indicators/",
      accessToken: await this.accessToken(),
      query: { date_from: query.dateFrom, date_to: query.dateTo },
    });
    return {
      dateFrom: dto.date_from,
      dateTo: dto.date_to,
      ...this.toSummary(dto),
      byCategory: dto.by_category.map((group) => this.toGroup(group)),
      byTechnician: dto.by_technician.map((group) => this.toGroup(group)),
    };
  }

  private toGroup(dto: GroupDto): IndicatorGroup {
    return { id: dto.id, name: dto.name, ...this.toSummary(dto) };
  }

  private toSummary(dto: SummaryDto): IndicatorSummary {
    return {
      total: dto.total,
      resolved: dto.resolved,
      averageResolutionHours: dto.average_resolution_hours,
      slaCompliancePercentage: dto.sla_compliance_percentage,
    };
  }
}
