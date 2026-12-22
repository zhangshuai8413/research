#!/usr/bin/env node
/**
 * Alan 手撕财报 / PeelLedger · 本地零依赖 MCP Server (stdio)
 *
 * 用于在 Antigravity / Cursor / Claude Desktop 中直接查询线上运营与研究数据：
 * - 全站访问统计（支持 research 与 logoDesign）
 * - 读者反馈与提问列表查询、状态更新
 * - 邮件订阅用户统计
 * - 书库与章节全文检索
 *
 * 环境变量：
 * - RESEARCH_SITE_URL   目标站点地址（默认 https://research.alan-design.win）
 * - RESEARCH_MCP_TOKEN  接口密钥（也可回退读取 MCP_API_TOKEN 或项目根目录 .env）
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const SERVER_NAME = "research-peelledger";
const SERVER_VERSION = "1.0.0";
const DEFAULT_SITE_URL = "https://research.alan-design.win";
const REQUEST_TIMEOUT_MS = 30_000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

function loadDotEnvFallback() {
  const out = {};
  for (const name of [".env.local", ".env"]) {
    const envPath = path.join(PROJECT_ROOT, name);
    if (!fs.existsSync(envPath)) continue;
    try {
      const raw = fs.readFileSync(envPath, "utf8");
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eq = trimmed.indexOf("=");
        if (eq <= 0) continue;
        const key = trimmed.slice(0, eq).trim();
        let val = trimmed.slice(eq + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!(key in out)) out[key] = val;
      }
    } catch {
      // ignore malformed local env file
    }
  }
  return out;
}

export function resolveRuntimeConfig(env = process.env) {
  const fallback = loadDotEnvFallback();
  const rawUrl = env.RESEARCH_SITE_URL || fallback.RESEARCH_SITE_URL || DEFAULT_SITE_URL;
  const siteUrl = String(rawUrl).trim().replace(/\/+$/, "");
  const token = String(
    env.RESEARCH_MCP_TOKEN || env.MCP_API_TOKEN || fallback.RESEARCH_MCP_TOKEN || fallback.MCP_API_TOKEN || ""
  ).trim();
  return { siteUrl, token };
}

async function apiRequest(config, method, pathname, { body, auth = true } = {}) {
  const headers = { Accept: "application/json" };
  if (auth) {
    if (!config.token) {
      throw new Error("未配置 RESEARCH_MCP_TOKEN（或 MCP_API_TOKEN）。请先在 MCP 客户端环境变量中配置密钥。");
    }
    headers.Authorization = `Bearer ${config.token}`;
  }
  const init = { method, headers, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) };
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(body);
  }
  let res;
  try {
    res = await fetch(`${config.siteUrl}${pathname}`, init);
  } catch (err) {
    if (err?.name === "TimeoutError" || err?.name === "AbortError") {
      throw new Error(`请求超时（>${Math.round(REQUEST_TIMEOUT_MS / 1000)}秒）：${pathname}`);
    }
    throw err;
  }
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text.slice(0, 300) };
  }
  if (!res.ok) {
    throw new Error(data.error || `请求失败 (${res.status}): ${pathname}`);
  }
  return data;
}

export const TOOLS = [
  {
    name: "get_analytics_summary",
    description: "查询 Alan 手撕财报（research）或作品站（logoDesign）在指定日期范围内的访问统计、热门页面/章节、来源与订阅数据。",
    inputSchema: {
      type: "object",
      properties: {
        appId: {
          type: "string",
          enum: ["research", "logoDesign"],
          description: "站点标识，默认 research",
        },
        from: {
          type: "string",
          description: "开始日期（YYYY-MM-DD，可选，默认最近 7 天）",
        },
        to: {
          type: "string",
          description: "结束日期（YYYY-MM-DD，可选，默认今天）",
        },
      },
    },
  },
  {
    name: "list_feedback",
    description: "查看线上收到的读者反馈与章节提问（kind=feedback 为用户反馈，kind=question 为章节提问）。",
    inputSchema: {
      type: "object",
      properties: {
        kind: {
          type: "string",
          enum: ["all", "feedback", "question"],
          description: "按类型筛选，默认 all",
        },
        status: {
          type: "string",
          enum: ["all", "new", "accepted", "ignored", "shipped"],
          description: "按处理状态筛选，默认 all",
        },
        limit: {
          type: "number",
          description: "最多返回条数（1-120），默认 50",
        },
      },
    },
  },
  {
    name: "update_feedback_status",
    description: "更新单条读者反馈或提问的处理状态。",
    inputSchema: {
      type: "object",
      required: ["id", "status"],
      properties: {
        id: { type: "string", description: "反馈/提问 ID" },
        status: {
          type: "string",
          enum: ["new", "accepted", "ignored", "shipped"],
          description: "目标状态：new(未处理), accepted(已采纳), ignored(忽略), shipped(已上线)",
        },
      },
    },
  },
  {
    name: "list_subscribers",
    description: "查看 Alan 手撕财报的邮件订阅总人数、多语种分布及最近订阅列表。",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "最多返回最近订阅条数（1-100），默认 30",
        },
      },
    },
  },
  {
    name: "search_books",
    description: "检索 Alan 手撕财报线上已发布的公司与行业研究书目及章节内容（留空关键词则返回最近更新的书目）。",
    inputSchema: {
      type: "object",
      properties: {
        q: { type: "string", description: "搜索关键词（支持空格分词）" },
        locale: {
          type: "string",
          enum: ["zh", "en", "ja", "ko"],
          description: "语言版本，默认 zh",
        },
      },
    },
  },
];

async function executeTool(name, args = {}, config) {
  if (name === "get_analytics_summary") {
    const params = new URLSearchParams();
    if (args.appId) params.set("appId", String(args.appId));
    if (args.from) params.set("from", String(args.from));
    if (args.to) params.set("to", String(args.to));
    const qs = params.toString();
    return await apiRequest(config, "GET", `/api/analytics/summary${qs ? `?${qs}` : ""}`);
  }

  if (name === "list_feedback") {
    const data = await apiRequest(config, "GET", "/api/analytics/feedback");
    const kind = args.kind && args.kind !== "all" ? String(args.kind) : "";
    const status = args.status && args.status !== "all" ? String(args.status) : "";
    const limit = Math.max(1, Math.min(120, Number(args.limit) || 50));
    const filtered = (data.items || [])
      .filter((item) => (!kind || item.kind === kind) && (!status || item.status === status));
    return {
      total: filtered.length,
      items: filtered.slice(0, limit),
    };
  }

  if (name === "update_feedback_status") {
    const id = String(args.id || "").trim();
    const status = String(args.status || "").trim();
    if (!id) throw new Error("请提供反馈 id");
    if (!["new", "accepted", "ignored", "shipped"].includes(status)) {
      throw new Error("无效状态，可选值：new, accepted, ignored, shipped");
    }
    await apiRequest(config, "PATCH", "/api/analytics/feedback", { body: { id, status } });
    return { ok: true, id, status };
  }

  if (name === "list_subscribers") {
    const data = await apiRequest(config, "GET", "/api/analytics/subscribers");
    const limit = Math.max(1, Math.min(100, Number(args.limit) || 30));
    return {
      total: data.total ?? 0,
      byLocale: data.byLocale ?? {},
      subscribers: Array.isArray(data.subscribers) ? data.subscribers.slice(0, limit) : [],
    };
  }

  if (name === "search_books") {
    const params = new URLSearchParams();
    const locale = ["zh", "en", "ja", "ko"].includes(String(args.locale)) ? String(args.locale) : "zh";
    params.set("locale", locale);
    if (args.q) params.set("q", String(args.q).trim());
    const data = await apiRequest(config, "GET", `/api/search?${params.toString()}`, { auth: false });
    return {
      total: Array.isArray(data.results) ? data.results.length : 0,
      results: (data.results || []).map((r) => ({
        ...r,
        url: `${config.siteUrl}${r.href}`,
      })),
    };
  }

  throw new Error(`未知工具：${name}`);
}

export async function handleRpcRequest(msg, config = resolveRuntimeConfig()) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") {
    return { jsonrpc: "2.0", id: msg?.id ?? null, error: { code: -32600, message: "Invalid Request" } };
  }
  if (msg.id === undefined) {
    return null;
  }

  const { id, method, params } = msg;
  try {
    if (method === "initialize") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: params?.protocolVersion || "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
        },
      };
    }
    if (method === "ping") {
      return { jsonrpc: "2.0", id, result: {} };
    }
    if (method === "tools/list") {
      return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
    }
    if (method === "tools/call") {
      const toolName = params?.name;
      const toolArgs = params?.arguments || {};
      try {
        const result = await executeTool(toolName, toolArgs, config);
        return {
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
          },
        };
      } catch (err) {
        return {
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: err?.message || String(err) }],
          },
        };
      }
    }
    return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  } catch (err) {
    return { jsonrpc: "2.0", id, error: { code: -32603, message: err?.message || "Internal error" } };
  }
}

function startStdioServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } })}\n`);
      return;
    }
    try {
      const response = await handleRpcRequest(parsed);
      if (response) {
        process.stdout.write(`${JSON.stringify(response)}\n`);
      }
    } catch (err) {
      if (parsed?.id !== undefined) {
        process.stdout.write(`${JSON.stringify({
          jsonrpc: "2.0",
          id: parsed.id,
          error: { code: -32603, message: err?.message || "Internal error" },
        })}\n`);
      }
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  startStdioServer();
}
