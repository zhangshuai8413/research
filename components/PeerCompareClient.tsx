"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics/client";
import type { Locale } from "@/lib/types";

export type CompareBookItem = {
  id: string;
  shelf: "company" | "industry" | "allocation";
  marketLabel: string;
  sectorLabel: string;
  searchText: string;
  title: string;
  stance: string;
  summary: string;
  updated: string;
  metaText: string;
  plain: {
    what: string;
    money: string;
    watch: string;
    risk: string;
  } | null;
  chapterTitles: string[];
};

const COMPARE_COPY: Record<
  Locale,
  {
    presetsLabel: string;
    presets: Array<{ label: string; ids: string[] }>;
    slotLabel: (index: number) => string;
    noneOption: string;
    pickerPlaceholder: string;
    pickerNoMatch: string;
    swapBtn: string;
    clearSlot: string;
    copyLink: string;
    copiedLink: string;
    copyMd: string;
    copiedMd: string;
    dimension: string;
    rowStance: string;
    rowSummary: string;
    rowWhat: string;
    rowMoney: string;
    rowWatch: string;
    rowRisk: string;
    rowChapters: string;
    readBook: string;
    notAvailable: string;
  }
> = {
  zh: {
    presetsLabel: "热门对比组合",
    presets: [
      { label: "AI 芯片三强", ids: ["nvda", "amd", "broadcom"] },
      { label: "光刻与半导体设备", ids: ["asml", "synopsys", "advantest"] },
      { label: "晶圆与存储", ids: ["tsmc", "hynix", "micron"] },
      { label: "AI 电力与液冷", ids: ["vrt", "gev", "yangtze"] },
      { label: "美股科技巨头", ids: ["apple", "microsoft", "meta"] },
      { label: "中国互联网", ids: ["tencent", "alibaba", "meituan"] },
      { label: "全球 OTA 双雄", ids: ["booking", "trip"] },
      { label: "中美银行与金融", ids: ["jpm", "cmb", "visa"] },
      { label: "创新药与医械", ids: ["lilly", "isrg", "mindray"] },
      { label: "制造出海与红利", ids: ["fuyao", "sailun", "sany"] },
    ],
    slotLabel: (i) => `对比标的 ${i + 1}`,
    noneOption: "不选（仅对比 2 家）",
    pickerPlaceholder: "搜公司名、代码或赛道…",
    pickerNoMatch: "没有匹配的标的",
    swapBtn: "⇄ 互换前两列",
    clearSlot: "清空此列",
    copyLink: "复制对比链接",
    copiedLink: "已复制链接",
    copyMd: "复制对比表 MD",
    copiedMd: "已复制 MD",
    dimension: "对比维度",
    rowStance: "核心立场",
    rowSummary: "一句话看懂",
    rowWhat: "做什么生意",
    rowMoney: "怎么赚钱",
    rowWatch: "重点盯什么",
    rowRisk: "最大风险",
    rowChapters: "核心拆解章节",
    readBook: "读完整研报 →",
    notAvailable: "—",
  },
  en: {
    presetsLabel: "Popular matchups",
    presets: [
      { label: "AI Silicon", ids: ["nvda", "amd", "broadcom"] },
      { label: "Semi Equipment & EDA", ids: ["asml", "synopsys", "advantest"] },
      { label: "Foundry & Memory", ids: ["tsmc", "hynix", "micron"] },
      { label: "AI Power & Cooling", ids: ["vrt", "gev", "yangtze"] },
      { label: "US Big Tech", ids: ["apple", "microsoft", "meta"] },
      { label: "China Internet", ids: ["tencent", "alibaba", "meituan"] },
      { label: "Global OTAs", ids: ["booking", "trip"] },
      { label: "Banks & Payments", ids: ["jpm", "cmb", "visa"] },
      { label: "Pharma & MedTech", ids: ["lilly", "isrg", "mindray"] },
      { label: "Global Industrials", ids: ["fuyao", "sailun", "sany"] },
    ],
    slotLabel: (i) => `Company ${i + 1}`,
    noneOption: "None (compare 2)",
    pickerPlaceholder: "Search ticker, company, or sector…",
    pickerNoMatch: "No matching companies",
    swapBtn: "⇄ Swap first 2",
    clearSlot: "Clear slot",
    copyLink: "Copy comparison link",
    copiedLink: "Link copied",
    copyMd: "Copy Markdown",
    copiedMd: "MD copied",
    dimension: "Dimension",
    rowStance: "Core Stance",
    rowSummary: "In One Line",
    rowWhat: "What It Does",
    rowMoney: "How It Makes Money",
    rowWatch: "Key Metric to Watch",
    rowRisk: "Biggest Risk",
    rowChapters: "Key Chapters",
    readBook: "Read full book →",
    notAvailable: "—",
  },
  ja: {
    presetsLabel: "注目の比較セット",
    presets: [
      { label: "AI 半導体3強", ids: ["nvda", "amd", "broadcom"] },
      { label: "露光・EDA・検査", ids: ["asml", "synopsys", "advantest"] },
      { label: "ファウンドリ・メモリ", ids: ["tsmc", "hynix", "micron"] },
      { label: "AI 電力・液冷", ids: ["vrt", "gev", "yangtze"] },
      { label: "米国ビッグテック", ids: ["apple", "microsoft", "meta"] },
      { label: "中国ネット大手", ids: ["tencent", "alibaba", "meituan"] },
      { label: "世界OTA対決", ids: ["booking", "trip"] },
      { label: "銀行・決済インフラ", ids: ["jpm", "cmb", "visa"] },
      { label: "医薬・医療機器", ids: ["lilly", "isrg", "mindray"] },
      { label: "製造グローバル勢", ids: ["fuyao", "sailun", "sany"] },
    ],
    slotLabel: (i) => `比較対象 ${i + 1}`,
    noneOption: "未選択（2社で比較）",
    pickerPlaceholder: "企業名・コード・業種で検索…",
    pickerNoMatch: "該当する企業がありません",
    swapBtn: "⇄ 1・2列を入替",
    clearSlot: "選択解除",
    copyLink: "比較リンクをコピー",
    copiedLink: "コピーしました",
    copyMd: "比較表 MD コピー",
    copiedMd: "MD コピー済",
    dimension: "比較項目",
    rowStance: "コア視点",
    rowSummary: "一言要約",
    rowWhat: "事業内容",
    rowMoney: "収益モデル",
    rowWatch: "注目指標",
    rowRisk: "最大リスク",
    rowChapters: "主な章構成",
    readBook: "レポートを読む →",
    notAvailable: "—",
  },
  ko: {
    presetsLabel: "인기 비교 조합",
    presets: [
      { label: "AI 반도체 3강", ids: ["nvda", "amd", "broadcom"] },
      { label: "장비·EDA 3강", ids: ["asml", "synopsys", "advantest"] },
      { label: "파운드리·메모리", ids: ["tsmc", "hynix", "micron"] },
      { label: "AI 전력·액체냉각", ids: ["vrt", "gev", "yangtze"] },
      { label: "미국 빅테크", ids: ["apple", "microsoft", "meta"] },
      { label: "중국 빅테크", ids: ["tencent", "alibaba", "meituan"] },
      { label: "글로벌 OTA 맞대결", ids: ["booking", "trip"] },
      { label: "은행·결제 인프라", ids: ["jpm", "cmb", "visa"] },
      { label: "제약·의료기기", ids: ["lilly", "isrg", "mindray"] },
      { label: "글로벌 제조 출해", ids: ["fuyao", "sailun", "sany"] },
    ],
    slotLabel: (i) => `비교 대상 ${i + 1}`,
    noneOption: "선택 안 함 (2곳 비교)",
    pickerPlaceholder: "기업명·티커·섹터 검색…",
    pickerNoMatch: "일치하는 기업이 없습니다",
    swapBtn: "⇄ 1·2열 바꾸기",
    clearSlot: "선택 해제",
    copyLink: "비교 링크 복사",
    copiedLink: "링크 복사됨",
    copyMd: "비교표 MD 복사",
    copiedMd: "MD 복사됨",
    dimension: "비교 항목",
    rowStance: "핵심 관점",
    rowSummary: "한 줄 요약",
    rowWhat: "무엇을 하는가",
    rowMoney: "어떻게 돈을 버는가",
    rowWatch: "핵심 체크 지표",
    rowRisk: "최대 리스크",
    rowChapters: "주요 챕터",
    readBook: "전체 리포트 보기 →",
    notAvailable: "—",
  },
};

function CompareBookPicker({
  label,
  value,
  items,
  allowEmpty,
  noneOption,
  placeholder,
  noMatchLabel,
  clearLabel,
  onChange,
}: {
  label: string;
  value: string;
  items: CompareBookItem[];
  allowEmpty: boolean;
  noneOption: string;
  placeholder: string;
  noMatchLabel: string;
  clearLabel: string;
  onChange: (nextId: string) => void;
}) {
  const listboxId = useId();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const selected = useMemo(() => items.find((it) => it.id === value) ?? null, [items, value]);

  const matches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    const parts = q.split(/\s+/).filter(Boolean);
    return items.filter((it) => parts.every((p) => it.searchText.includes(p)));
  }, [items, search]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(".compare-picker-opt.is-active");
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIdx, open]);

  function selectId(id: string) {
    onChange(id);
    setOpen(false);
    setSearch("");
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      setSearch("");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIdx((prev) => (matches.length > 0 ? (prev + 1) % matches.length : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIdx((prev) =>
        matches.length > 0 ? (prev - 1 + matches.length) % matches.length : 0,
      );
      return;
    }
    if (event.key === "Enter" && matches[activeIdx]) {
      event.preventDefault();
      selectId(matches[activeIdx].id);
    }
  }

  return (
    <div ref={wrapRef} className="compare-slot">
      <span className="compare-slot-label">{label}</span>
      <div className="compare-picker-trigger-row">
        <button
          type="button"
          className={open ? "compare-picker-trigger is-open" : "compare-picker-trigger"}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-haspopup="listbox"
          onClick={() => {
            setOpen((prev) => !prev);
            setActiveIdx(0);
          }}
        >
          <span className="compare-picker-value">
            {selected ? (
              <>
                <span className="compare-picker-title">{selected.title}</span>
                <span className="compare-picker-badge">{selected.marketLabel}</span>
              </>
            ) : (
              <span className="compare-picker-empty">{noneOption}</span>
            )}
          </span>
          <span className="compare-picker-caret" aria-hidden="true">
            ▾
          </span>
        </button>
        {allowEmpty && value ? (
          <button
            type="button"
            className="compare-picker-clear"
            aria-label={clearLabel}
            title={clearLabel}
            onClick={() => selectId("")}
          >
            ×
          </button>
        ) : null}
      </div>

      {open ? (
        <div className="compare-picker-panel">
          <div className="compare-picker-search-wrap">
            <input
              ref={inputRef}
              type="search"
              className="compare-picker-search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setActiveIdx(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              aria-label={placeholder}
            />
          </div>
          <ul ref={listRef} id={listboxId} className="compare-picker-list" role="listbox">
            {allowEmpty && !search.trim() ? (
              <li role="option" aria-selected={value === ""}>
                <button
                  type="button"
                  className={
                    value === ""
                      ? "compare-picker-opt is-muted is-selected"
                      : "compare-picker-opt is-muted"
                  }
                  onClick={() => selectId("")}
                >
                  {noneOption}
                </button>
              </li>
            ) : null}
            {matches.length === 0 ? (
              <li className="compare-picker-nomatch">{noMatchLabel}</li>
            ) : (
              matches.map((item, idx) => {
                const isSelected = item.id === value;
                const isActive = idx === activeIdx;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={[
                        "compare-picker-opt",
                        isActive ? "is-active" : "",
                        isSelected ? "is-selected" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => selectId(item.id)}
                    >
                      <span className="compare-picker-opt-title">{item.title}</span>
                      <span className="compare-picker-opt-meta">
                        {item.marketLabel} · {item.sectorLabel}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function PeerCompareClient({
  locale,
  items,
}: {
  locale: Locale;
  items: CompareBookItem[];
}) {
  const copy = COMPARE_COPY[locale];
  const byId = useMemo(() => new Map(items.map((item) => [item.id, item])), [items]);

  const defaultIds = useMemo(() => {
    const preferred = ["nvda", "amd", "broadcom"].filter((id) => byId.has(id));
    if (preferred.length >= 2) {
      return [preferred[0] ?? "", preferred[1] ?? "", preferred[2] ?? ""];
    }
    return [items[0]?.id ?? "", items[1]?.id ?? "", items[2]?.id ?? ""];
  }, [byId, items]);

  const [slots, setSlots] = useState<[string, string, string]>([
    defaultIds[0] ?? "",
    defaultIds[1] ?? "",
    defaultIds[2] ?? "",
  ]);
  const [copied, setCopied] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("books");
      if (!raw) return;
      const parsed = raw
        .split(",")
        .map((id) => id.trim())
        .filter((id) => byId.has(id));
      if (parsed.length >= 2) {
        setSlots([parsed[0] ?? "", parsed[1] ?? "", parsed[2] ?? ""]);
      } else if (parsed.length === 1) {
        const primary = parsed[0];
        const presetMatch = copy.presets.find((p) => p.ids.includes(primary));
        if (presetMatch) {
          const ordered = [primary, ...presetMatch.ids.filter((id) => id !== primary && byId.has(id))];
          setSlots([ordered[0] ?? "", ordered[1] ?? "", ordered[2] ?? ""]);
        } else {
          const primaryBook = byId.get(primary);
          const peers = items
            .filter(
              (item) =>
                item.id !== primary &&
                (!primaryBook || item.sectorLabel === primaryBook.sectorLabel || item.shelf === primaryBook.shelf),
            )
            .sort((a, b) => {
              const aSame = primaryBook && a.sectorLabel === primaryBook.sectorLabel ? 0 : 1;
              const bSame = primaryBook && b.sectorLabel === primaryBook.sectorLabel ? 0 : 1;
              return aSame - bSame;
            })
            .map((item) => item.id);
          setSlots([primary, peers[0] ?? "", peers[1] ?? ""]);
        }
      }
    } catch {
      // ignore URL errors
    }
  }, [byId, copy.presets, items]);

  const activeBooks = useMemo(() => {
    const seen = new Set<string>();
    const list: CompareBookItem[] = [];
    for (const id of slots) {
      if (!id || seen.has(id)) continue;
      const found = byId.get(id);
      if (found) {
        seen.add(id);
        list.push(found);
      }
    }
    return list;
  }, [byId, slots]);

  function updateSlots(next: [string, string, string]) {
    setSlots(next);
    try {
      const ids = next.filter(Boolean);
      const url = new URL(window.location.href);
      if (ids.length >= 2) {
        url.searchParams.set("books", ids.join(","));
      } else {
        url.searchParams.delete("books");
      }
      window.history.replaceState({}, "", url.pathname + url.search);
    } catch {
      // ignore URL errors
    }
  }

  function applyPreset(label: string, ids: string[]) {
    const valid = ids.filter((id) => byId.has(id));
    if (valid.length < 2) return;
    updateSlots([valid[0] ?? "", valid[1] ?? "", valid[2] ?? ""]);
    trackEvent("compare_preset", { preset: label, ids: valid.join(","), locale });
  }

  function swapFirstTwo() {
    updateSlots([slots[1], slots[0], slots[2]]);
    trackEvent("compare_select", { action: "swap", ids: `${slots[1]},${slots[0]}`, locale });
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  async function handleCopyMarkdown() {
    const esc = (value: string) => value.replace(/\|/g, "\\|").replace(/\n+/g, " ");
    const header = `| ${copy.dimension} | ${activeBooks.map((b) => esc(b.title)).join(" | ")} |`;
    const sep = `| --- | ${activeBooks.map(() => "---").join(" | ")} |`;
    const rows: Array<[string, (b: CompareBookItem) => string]> = [
      [copy.rowStance, (b) => b.stance],
      [copy.rowSummary, (b) => b.summary],
      [copy.rowWhat, (b) => b.plain?.what || copy.notAvailable],
      [copy.rowMoney, (b) => b.plain?.money || copy.notAvailable],
      [copy.rowWatch, (b) => b.plain?.watch || copy.notAvailable],
      [copy.rowRisk, (b) => b.plain?.risk || copy.notAvailable],
    ];
    const body = rows.map(
      ([label, getter]) => `| **${esc(label)}** | ${activeBooks.map((b) => esc(getter(b))).join(" | ")} |`,
    );
    const md = [header, sep, ...body, "", `Source: ${window.location.href}`].join("\n");
    try {
      await navigator.clipboard.writeText(md);
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <>
      <div className="compare-controls">
        <div className="compare-presets">
          <span className="compare-preset-label">{copy.presetsLabel}</span>
          {copy.presets.map((preset) => {
            const validIds = preset.ids.filter((id) => byId.has(id));
            if (validIds.length < 2) return null;
            const isActive =
              validIds.length === activeBooks.length &&
              validIds.every((id, idx) => activeBooks[idx]?.id === id);
            return (
              <button
                key={preset.label}
                type="button"
                className={isActive ? "compare-preset-btn is-active" : "compare-preset-btn"}
                onClick={() => applyPreset(preset.label, validIds)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <div className="compare-utility-actions">
          <button type="button" className="compare-preset-btn" onClick={swapFirstTwo}>
            {copy.swapBtn}
          </button>
          <button type="button" className="compare-preset-btn" onClick={() => void handleCopyMarkdown()}>
            {copiedMd ? copy.copiedMd : copy.copyMd}
          </button>
          <button type="button" className="compare-preset-btn" onClick={() => void handleCopyLink()}>
            {copied ? copy.copiedLink : copy.copyLink}
          </button>
        </div>
      </div>

      <div className="compare-selectors">
        {[0, 1, 2].map((index) => (
          <CompareBookPicker
            key={index}
            label={copy.slotLabel(index)}
            value={slots[index]}
            items={items}
            allowEmpty={index === 2}
            noneOption={copy.noneOption}
            placeholder={copy.pickerPlaceholder}
            noMatchLabel={copy.pickerNoMatch}
            clearLabel={copy.clearSlot}
            onChange={(nextId) => {
              const next: [string, string, string] = [...slots] as [string, string, string];
              next[index] = nextId;
              updateSlots(next);
              trackEvent("compare_select", { slot: index + 1, bookId: nextId || "none", locale });
            }}
          />
        ))}
      </div>

      <div className="compare-table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col" className="compare-dim-col">
                {copy.dimension}
              </th>
              {activeBooks.map((book) => (
                <th key={book.id} scope="col">
                  <div className="compare-book-head">
                    <a className="compare-book-title" href={`/${locale}/${book.id}`}>
                      {book.title}
                    </a>
                    <span className="compare-book-meta">
                      {book.marketLabel} · {book.metaText} · {book.updated}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className="compare-dim-col">
                {copy.rowStance}
              </th>
              {activeBooks.map((book) => (
                <td key={book.id} className="compare-stance">
                  {book.stance}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="compare-dim-col">
                {copy.rowSummary}
              </th>
              {activeBooks.map((book) => (
                <td key={book.id}>{book.summary}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="compare-dim-col">
                {copy.rowWhat}
              </th>
              {activeBooks.map((book) => (
                <td key={book.id}>{book.plain?.what || copy.notAvailable}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="compare-dim-col">
                {copy.rowMoney}
              </th>
              {activeBooks.map((book) => (
                <td key={book.id}>{book.plain?.money || copy.notAvailable}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="compare-dim-col">
                {copy.rowWatch}
              </th>
              {activeBooks.map((book) => (
                <td key={book.id}>{book.plain?.watch || copy.notAvailable}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="compare-dim-col">
                {copy.rowRisk}
              </th>
              {activeBooks.map((book) => (
                <td key={book.id} className="compare-risk">
                  {book.plain?.risk || copy.notAvailable}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="compare-dim-col">
                {copy.rowChapters}
              </th>
              {activeBooks.map((book) => (
                <td key={book.id}>
                  <ol style={{ margin: 0, paddingLeft: "18px" }}>
                    {book.chapterTitles.slice(0, 6).map((title) => (
                      <li key={title}>{title}</li>
                    ))}
                  </ol>
                  <div className="compare-actions-row">
                    <a className="crumb" href={`/${locale}/${book.id}`}>
                      {copy.readBook}
                    </a>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
