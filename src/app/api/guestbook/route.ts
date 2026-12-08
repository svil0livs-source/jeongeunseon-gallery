import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  addEntry,
  cleanText,
  deleteEntry,
  getStore,
  listEntries,
  MAX_LIST,
  newEntryId,
  type GuestbookEntry,
} from "@/lib/guestbook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NAME_MAX = 30;
const MESSAGE_MIN = 2;
const MESSAGE_MAX = 500;
const ARTWORK_MAX = 40;

/** 저장소가 연결되기 전에도 화면이 깨지지 않도록 항상 같은 모양으로 답합니다. */
const noStore = { "Cache-Control": "no-store" };

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: noStore });
}

/** 간단한 남용 방지 — 같은 IP에서 10분에 10편까지. (서버리스에서는 인스턴스 단위) */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 10;
const recentPosts = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const stamps = (recentPosts.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  if (stamps.length >= RATE_LIMIT) {
    recentPosts.set(ip, stamps);
    return true;
  }
  stamps.push(now);
  recentPosts.set(ip, stamps);
  if (recentPosts.size > 500) {
    for (const [key, times] of recentPosts) {
      if (times.every((time) => now - time >= RATE_WINDOW_MS)) recentPosts.delete(key);
    }
  }
  return false;
}

/** 관리자 키 비교 — 길이 차이로 정보가 새지 않도록 해시 후 상수 시간 비교 */
function isAdminKeyValid(candidate: string | null | undefined): "ok" | "invalid" | "unset" {
  const expected = process.env.GUESTBOOK_ADMIN_KEY;
  if (!expected) return "unset";
  if (!candidate) return "invalid";
  const a = createHash("sha256").update(candidate, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b) ? "ok" : "invalid";
}

export async function GET(request: Request) {
  const store = getStore();
  const admin = isAdminKeyValid(request.headers.get("x-admin-key"));

  if (!store) {
    return json({ configured: false, admin: false, entries: [] });
  }

  try {
    const entries = await listEntries(store, MAX_LIST);
    return json({
      configured: true,
      admin: admin === "ok",
      entries,
    });
  } catch (error) {
    console.error("[guestbook] 목록을 불러오지 못했습니다.", error);
    return json({ configured: true, admin: false, entries: [], error: "목록을 불러오지 못했습니다." }, 502);
  }
}

export async function POST(request: Request) {
  const store = getStore();
  if (!store) {
    return json(
      {
        configured: false,
        error: "지금은 방명록 저장소를 연결하는 중입니다. 곧 다시 남겨 주세요.",
      },
      503,
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "요청을 읽지 못했습니다." }, 400);
  }

  // honeypot — 사람에게는 보이지 않는 칸. 채워져 있으면 봇으로 보고 조용히 성공으로 답합니다.
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return json({ ok: true, skipped: true });
  }

  const name = cleanText(body.name, NAME_MAX);
  const message = cleanText(body.message, MESSAGE_MAX);
  const artworkTitleRaw = cleanText(body.artworkTitle, ARTWORK_MAX);
  const artworkTitle = artworkTitleRaw.length > 0 ? artworkTitleRaw : null;

  if (name.length < 1) {
    return json({ error: "성함을 적어 주세요." }, 400);
  }
  if (message.length < MESSAGE_MIN) {
    return json({ error: "남기실 말씀을 두 글자 이상 적어 주세요." }, 400);
  }

  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (isRateLimited(ip)) {
    return json({ error: "잠시 후 다시 남겨 주세요." }, 429);
  }

  const entry: GuestbookEntry = {
    id: newEntryId(),
    name,
    message,
    artworkTitle,
    createdAt: new Date().toISOString(),
  };

  try {
    await addEntry(store, entry);
    return json({ ok: true, entry }, 201);
  } catch (error) {
    console.error("[guestbook] 저장하지 못했습니다.", error);
    return json({ error: "말씀을 남기지 못했습니다. 잠시 후 다시 시도해 주세요." }, 502);
  }
}

export async function DELETE(request: Request) {
  const store = getStore();
  if (!store) {
    return json({ configured: false, error: "아직 저장소가 연결되지 않았습니다." }, 503);
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    body = {};
  }

  const headerKey = request.headers.get("x-admin-key");
  const bodyKey = typeof body.adminKey === "string" ? body.adminKey : null;
  const check = isAdminKeyValid(headerKey ?? bodyKey);

  if (check === "unset") {
    return json(
      { error: "관리자 삭제가 아직 설정되지 않았습니다. (환경변수 GUESTBOOK_ADMIN_KEY)" },
      503,
    );
  }
  if (check !== "ok") {
    return json({ error: "관리자 비밀번호가 맞지 않습니다." }, 401);
  }

  const queryId = new URL(request.url).searchParams.get("id");
  const id = typeof body.id === "string" && body.id.length > 0 ? body.id : queryId;
  if (!id) {
    return json({ error: "삭제할 방명록을 찾지 못했습니다." }, 400);
  }

  try {
    const removed = await deleteEntry(store, id);
    if (!removed) {
      return json({ error: "이미 지워졌거나 없는 방명록입니다." }, 404);
    }
    return json({ ok: true, id });
  } catch (error) {
    console.error("[guestbook] 삭제하지 못했습니다.", error);
    return json({ error: "삭제하지 못했습니다. 잠시 후 다시 시도해 주세요." }, 502);
  }
}
