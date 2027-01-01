import { bookCopy, books, chapterCopy, visibleChapters } from "@/lib/content";
import { taxonomyOf } from "@/lib/book-taxonomy";
import type { Book, Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export type NextBookSummary = {
  id: string;
  title: string;
  stance: string;
  metaText: string;
};

const INDUSTRY_CLUSTERS: readonly (readonly string[])[] = [
  // AI Silicon, Foundry, Lithography & EDA/Test Equipment
  ["nvda", "tsmc", "asml", "broadcom", "amd", "synopsys", "advantest", "naura", "intel", "semiconductor"],
  // HBM Memory, Optical Transceivers, Interconnects & Display
  ["hynix", "micron", "innolight", "amphenol", "luxshare", "boe", "tsmc", "nvda"],
  // AI Power, Liquid Cooling, Turbines & Baseload Utilities
  ["vrt", "gev", "yangtze", "shenhua", "ge", "cnooc"],
  // US Big Tech, Cloud, Enterprise Software & Cybersecurity
  ["microsoft", "apple", "amazon", "google", "meta", "anthropic", "crowdstrike", "csu", "spacex-tesla"],
  // China Internet Platforms & Global OTA Mirrors
  ["tencent", "alibaba", "meituan", "trip", "booking", "hkex"],
  // Global Banking, Payment Rails, Exchanges & Credit Ratings
  ["jpm", "cmb", "visa", "spgi", "hkex", "berkshire", "shosha"],
  // Pharma, Surgical Robotics, MedTech & Biologics CDMO
  ["lilly", "isrg", "mindray", "sambio", "wuxi", "pharma"],
  // Global Consumer Moats, Membership Retail & IP
  ["costco", "moutai", "nongfu", "nintendo", "baijiu", "midea", "hog"],
  // Precision Automation, Aerospace, Auto Outbound & Machinery
  ["keyence", "ge", "fuyao", "sailun", "sany", "hikvision", "catl", "robots", "amphenol", "midea"],
  // Industrial Gases, Semiconductor Materials, Chemicals & Resources
  ["linde", "shinetsu", "wanhua", "yangnong", "zijin", "cnooc", "shenhua", "mining", "solar", "shosha"],
  // Macro & Multi-Asset Allocation
  ["roadmap2027", "us-h2", "roadmap", "h1", "shosha", "berkshire"],
];

function summarizeBook(candidate: Book, locale: Locale): NextBookSummary {
  const ui = copyOf(locale);
  const releasedCount = visibleChapters(candidate, locale).filter(
    (ch) => ch.released && Boolean(chapterCopy(ch, locale)),
  ).length;
  const minutes = Math.max(2, Math.round(releasedCount * 0.8));
  const text = bookCopy(candidate, locale);
  return {
    id: candidate.id,
    title: text.title,
    stance: text.stance,
    metaText: ui.bookMeta(releasedCount, minutes),
  };
}

export function pickNextBook(book: Book, locale: Locale): NextBookSummary | undefined {
  const orderedBooks = [...books]
    .reverse()
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .filter((candidate) =>
      visibleChapters(candidate, locale).some(
        (ch) => ch.released && Boolean(chapterCopy(ch, locale)),
      ),
    );
  const sameShelf = orderedBooks.filter((candidate) => candidate.shelf === book.shelf);
  const shelfIndex = sameShelf.findIndex((candidate) => candidate.id === book.id);
  const pickedNext =
    sameShelf.length > 1
      ? sameShelf[(shelfIndex + 1) % sameShelf.length]
      : orderedBooks.find((candidate) => candidate.id !== book.id);

  if (!pickedNext) return undefined;
  return summarizeBook(pickedNext, locale);
}

export function pickRelatedBooks(
  book: Book,
  locale: Locale,
  excludeId?: string,
  limit = 3,
): NextBookSummary[] {
  const releasedBooks = books.filter(
    (candidate) =>
      candidate.id !== book.id &&
      candidate.id !== excludeId &&
      visibleChapters(candidate, locale).some(
        (ch) => ch.released && Boolean(chapterCopy(ch, locale)),
      ),
  );
  const byId = new Map(releasedBooks.map((b) => [b.id, b]));
  const picked: Book[] = [];
  const seen = new Set<string>();

  for (const cluster of INDUSTRY_CLUSTERS) {
    if (!cluster.includes(book.id)) continue;
    for (const peerId of cluster) {
      if (peerId === book.id || seen.has(peerId)) continue;
      const peer = byId.get(peerId);
      if (peer) {
        picked.push(peer);
        seen.add(peerId);
        if (picked.length >= limit) break;
      }
    }
    if (picked.length >= limit) break;
  }

  if (picked.length < limit) {
    const bookSector = taxonomyOf(book.id).sector;
    for (const candidate of releasedBooks) {
      if (seen.has(candidate.id) || taxonomyOf(candidate.id).sector !== bookSector) continue;
      picked.push(candidate);
      seen.add(candidate.id);
      if (picked.length >= limit) break;
    }
  }

  if (picked.length < limit) {
    for (const candidate of releasedBooks) {
      if (candidate.shelf !== book.shelf || seen.has(candidate.id)) continue;
      picked.push(candidate);
      seen.add(candidate.id);
      if (picked.length >= limit) break;
    }
  }

  return picked.slice(0, limit).map((item) => summarizeBook(item, locale));
}
