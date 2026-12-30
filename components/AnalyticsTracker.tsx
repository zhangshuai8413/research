"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  ANALYTICS_APP_ID,
  collectClientTelemetry,
  getSessionId,
  getVisitorId,
  isAnalyticsIgnored,
  isNonTrackedHost,
  sendAnalytics,
  trackEvent,
} from "@/lib/analytics/client";

const SCROLL_MILESTONES = [25, 50, 75, 100];

export function AnalyticsTracker() {
  const pathname = usePathname();
  const visibleMs = useRef(0);
  const tickAt = useRef<number | null>(null);
  const pathRef = useRef(pathname);

  useEffect(() => {
    if (
      !ANALYTICS_APP_ID ||
      !pathname ||
      pathname.startsWith("/monitor") ||
      isNonTrackedHost() ||
      isAnalyticsIgnored()
    ) {
      return;
    }

    const fullPath = `${pathname}${window.location.search || ""}`;

    // flush previous path stay
    if (pathRef.current && pathRef.current !== fullPath && tickAt.current != null) {
      visibleMs.current += Date.now() - tickAt.current;
      tickAt.current = Date.now();
      sendAnalytics({
        appId: ANALYTICS_APP_ID,
        type: "leave",
        sessionId: getSessionId(),
        visitorId: getVisitorId(),
        path: pathRef.current,
        ms: visibleMs.current,
        ts: Date.now(),
      });
      visibleMs.current = 0;
    }

    pathRef.current = fullPath;
    tickAt.current = document.visibilityState === "visible" ? Date.now() : null;

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let cancelled = false;
    let pvIdleId: number | null = null;
    let pvTimerId: number | null = null;
    const sendPageview = () => {
      pvIdleId = null;
      pvTimerId = null;
      const pageTitle = document.title;
      const pageReferrer = document.referrer || undefined;
      void collectClientTelemetry().then((clientMeta) => {
        if (cancelled) return;
        sendAnalytics({
          appId: ANALYTICS_APP_ID,
          type: "pageview",
          sessionId: getSessionId(),
          visitorId: getVisitorId(),
          path: fullPath,
          title: pageTitle,
          referrer: pageReferrer,
          meta: clientMeta,
          ts: Date.now(),
        });
      });
    };
    if (typeof w.requestIdleCallback === "function") {
      pvIdleId = w.requestIdleCallback(sendPageview, { timeout: 1500 });
    } else {
      pvTimerId = window.setTimeout(sendPageview, 300);
    }

    const firedDepths = new Set<number>();
    let scrollTimer: number | null = null;
    const checkScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
      const pct = maxScroll <= 40 ? 100 : Math.min(100, Math.round((window.scrollY / maxScroll) * 100));
      for (const milestone of SCROLL_MILESTONES) {
        if (pct >= milestone && !firedDepths.has(milestone)) {
          firedDepths.add(milestone);
          trackEvent("scroll_depth", { depth: milestone }, fullPath);
        }
      }
    };
    const onScroll = () => {
      if (scrollTimer != null) return;
      scrollTimer = window.setTimeout(() => {
        scrollTimer = null;
        checkScroll();
      }, 300);
    };

    const onCopy = () => {
      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        (active.tagName === "INPUT" ||
          active.tagName === "TEXTAREA" ||
          active.isContentEditable)
      ) {
        return;
      }
      const sel = window.getSelection()?.toString().trim() ?? "";
      if (sel.length >= 10) {
        const snippet = sel.replace(/\s+/g, " ").slice(0, 100);
        trackEvent("copy_text", { length: sel.length, snippet }, fullPath);
      }
    };

    let errorCount = 0;
    const onError = (event: ErrorEvent) => {
      if (errorCount >= 3) return;
      errorCount += 1;
      trackEvent("js_error", { message: String(event.message || "error").slice(0, 140) }, fullPath);
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      if (errorCount >= 3) return;
      errorCount += 1;
      trackEvent("js_error", { message: String(event.reason || "rejection").slice(0, 140) }, fullPath);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (tickAt.current != null) {
          visibleMs.current += Date.now() - tickAt.current;
          tickAt.current = null;
        }
        sendAnalytics({
          appId: ANALYTICS_APP_ID,
          type: "leave",
          sessionId: getSessionId(),
          visitorId: getVisitorId(),
          path: pathRef.current,
          ms: visibleMs.current,
          ts: Date.now(),
        });
      } else if (tickAt.current == null) {
        tickAt.current = Date.now();
      }
    };

    const heartbeat = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      if (tickAt.current != null) {
        visibleMs.current += now - tickAt.current;
        tickAt.current = now;
      }
      sendAnalytics({
        appId: ANALYTICS_APP_ID,
        type: "heartbeat",
        sessionId: getSessionId(),
        visitorId: getVisitorId(),
        path: pathRef.current,
        ms: visibleMs.current,
        ts: now,
      });
    }, 15000);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onVisibility);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("copy", onCopy);
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);

    return () => {
      cancelled = true;
      if (pvIdleId !== null && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(pvIdleId);
      }
      if (pvTimerId !== null) {
        window.clearTimeout(pvTimerId);
      }
      window.clearInterval(heartbeat);
      if (scrollTimer != null) window.clearTimeout(scrollTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onVisibility);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("copy", onCopy);
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, [pathname]);

  return null;
}
