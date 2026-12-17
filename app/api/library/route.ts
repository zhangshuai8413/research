import { NextResponse } from "next/server";
import { getLibrarySnapshot, resolveLibraryActor } from "@/lib/library-store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { userId, guestCookieToSet } = await resolveLibraryActor(request);
    const snapshot = await getLibrarySnapshot(userId);
    const response = NextResponse.json(snapshot, {
      headers: { "Cache-Control": "no-store" },
    });
    if (guestCookieToSet) {
      response.headers.append("Set-Cookie", guestCookieToSet);
    }
    return response;
  } catch (error) {
    console.error("[api/library] GET failed:", error);
    return NextResponse.json(
      { error: "failed_to_load_library" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
