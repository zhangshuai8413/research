import type { PublicUser } from "@/lib/user-auth";

export type EntitlementScope = "all_books" | `book:${string}`;

export type UserEntitlement = {
  id: string;
  userId: string;
  scope: EntitlementScope;
  plan: "free" | "pro" | "lifetime" | "single_book";
  status: "active" | "expired" | "canceled";
  expiresAt: number | null;
};

export type ChapterAccessTarget = {
  bookId: string;
  chapterId: string;
  chapterIndex?: number;
};

export type AccessDecision = {
  allowed: boolean;
  reason: "free" | "entitled" | "login_required" | "paywall";
  userId?: string;
};

/**
 * Single centralized entry point for future paywall / subscription / single-book checks.
 *
 * Phase 1: All chapters are open (`allowed: true, reason: "free"`).
 * Phase 2: Replace the body with `user_entitlements` lookups (supporting both
 * `all_books` subscriptions and `book:<id>` one-time purchases, plus free preview chapters).
 */
export function canReadChapter(
  user: PublicUser | null,
  _target: ChapterAccessTarget,
  entitlements: UserEntitlement[] = [],
): AccessDecision {
  const now = Date.now();
  const hasEntitlement = entitlements.some(
    (item) =>
      item.status === "active" &&
      (item.expiresAt === null || item.expiresAt > now) &&
      (item.scope === "all_books" || item.scope === `book:${_target.bookId}`),
  );

  if (hasEntitlement) {
    return { allowed: true, reason: "entitled", userId: user?.id };
  }

  return { allowed: true, reason: "free", userId: user?.id };
}
