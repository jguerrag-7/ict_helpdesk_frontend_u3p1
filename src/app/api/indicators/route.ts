import type { NextRequest } from "next/server";
import { DomainError, ValidationError } from "@/modules/shared/domain/errors";
import { SharedMessages } from "@/modules/shared/domain/messages";
import { getContainer } from "@/ui/session/server-session";

const STATUS_BY_KIND: Record<string, number> = {
  validation: 400,
  authentication: 401,
  forbidden: 403,
  "not-found": 404,
  "rate-limit": 429,
  unavailable: 503,
};

/** Entrega los indicadores a los componentes de cliente, que no pueden leer el token de la sesión. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  try {
    const container = await getContainer();
    const report = await container.indicators.getReport.execute({
      dateFrom: params.get("dateFrom") ?? undefined,
      dateTo: params.get("dateTo") ?? undefined,
    });
    return Response.json(report, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (!(error instanceof DomainError)) {
      return Response.json({ detail: SharedMessages.unexpected }, { status: 500 });
    }
    const fieldMessage = error instanceof ValidationError ? Object.values(error.fieldErrors)[0]?.[0] : undefined;
    return Response.json({ detail: fieldMessage ?? error.message }, { status: STATUS_BY_KIND[error.kind] ?? 500 });
  }
}
