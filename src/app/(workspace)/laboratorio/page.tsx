import type { Metadata } from "next";
import { Suspense } from "react";
import { ForbiddenNotice } from "@/ui/components/forbidden-notice";
import { LoadingBlock } from "@/ui/components/loading-block";
import { PageHeader } from "@/ui/components/page-header";
import { ClassNames } from "@/ui/lib/class-names";
import { runQuery } from "@/ui/lib/error-routing";
import { getCurrentProfile } from "@/ui/session/server-session";

export const metadata: Metadata = { title: "Laboratorio" };

async function LaboratoryContent() {
  const profile = await runQuery(getCurrentProfile);
  if (!profile.permissions.indicators.read) {
    return <ForbiddenNotice />;
  }
  return (
    <div className={ClassNames.emptyState}>
      <p className={ClassNames.titleCard}>Todavía no hay ensayos</p>
      <p className="text-secundario">
        Crea la carpeta de cada ensayo dentro de <code>src/app/(workspace)/laboratorio</code> y enlázalo desde aquí.
      </p>
    </div>
  );
}

/** Portada de las páginas de ensayo, separadas de las pantallas de la Mesa de Ayuda. */
export default function LaboratoryPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Laboratorio" description="Páginas de ensayo de la práctica." />
      <Suspense fallback={<LoadingBlock />}>
        <LaboratoryContent />
      </Suspense>
    </div>
  );
}
