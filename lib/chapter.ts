import type { ChartKind, Chapter, ChapterCopy, ChapterLayout } from "@/lib/types";

export function layoutOf(chapter: Chapter): ChapterLayout {
  return chapter.layout ?? "chart";
}

export function chartOf(chapter: Chapter): ChartKind {
  return chapter.chart ?? "bar";
}

export function chapterReady(chapter: Chapter, copy: ChapterCopy | undefined): boolean {
  if (!copy?.summary) return false;
  const layout = layoutOf(chapter);
  if (layout === "chart") {
    const kind = chartOf(chapter);
    if (kind === "combo") {
      return Boolean(
        copy.comboChart?.categories?.length &&
          copy.comboChart.barValues?.length &&
          copy.comboChart.lineValues?.length,
      );
    }
    if (kind === "stacked") {
      return Boolean(copy.stackedChart?.categories?.length && copy.stackedChart.series?.length);
    }
    if (kind === "scatter") {
      return Boolean(copy.scatterChart?.points?.length);
    }
    return Boolean(chapter.values?.length && copy.categories?.length);
  }
  if (layout === "thesis") return Boolean(copy.points?.length);
  if (layout === "timeline") return Boolean(copy.timeline?.length);
  if (layout === "compare") return Boolean(copy.compare);
  if (layout === "matrix") {
    return Boolean(copy.matrix?.headers?.length && copy.matrix.rows?.length);
  }
  if (layout === "bridge") return Boolean(copy.bridge?.steps?.length);
  if (layout === "flow") return Boolean(copy.flow?.stages?.length);
  if (layout === "scenarios") return Boolean(copy.scenarios?.cards?.length);
  if (layout === "horizons") return Boolean(copy.horizons?.tiers?.length);
  if (layout === "diagram") {
    return Boolean(copy.diagram?.groups?.length || copy.diagram?.tracks?.length);
  }
  if (layout === "sheet") {
    return Boolean(copy.sheet?.headers?.length && copy.sheet?.rows?.length);
  }
  if (layout === "sankey") {
    return Boolean(copy.sankey?.nodes?.length && copy.sankey?.links?.length);
  }
  if (layout === "mermaid") {
    return Boolean(copy.mermaid?.code?.trim());
  }
  return false;
}
