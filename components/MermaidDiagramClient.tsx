"use client";

import dynamic from "next/dynamic";
import type { Locale, MermaidData } from "@/lib/types";

const LazyMermaidDiagram = dynamic(
  () => import("@/components/MermaidDiagram").then((mod) => mod.MermaidDiagram),
  {
    ssr: false,
    loading: () => (
      <section className="mermaid-card">
        <div className="mermaid-stage">
          <div className="mermaid-loading">Loading diagram…</div>
        </div>
      </section>
    ),
  },
);

export function MermaidDiagramClient(props: {
  data: MermaidData;
  locale: Locale;
  supplementary?: boolean;
}) {
  return <LazyMermaidDiagram {...props} />;
}
