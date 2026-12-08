/**
 * 방명록 저장소 — Upstash Redis REST API를 의존성 없이 `fetch`로 호출합니다.
 *
 * Vercel Dashboard → Storage 에서 Upstash Redis(또는 KV)를 프로젝트에 연결하면
 * 아래 환경변수 중 한 쌍이 자동으로 들어옵니다.
 *   - KV_REST_API_URL      / KV_REST_API_TOKEN        (Vercel KV)
 *   - UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN (Upstash Redis)
 * 아직 연결 전이면 `configured: false` 로 조용히 안내하고 500을 내지 않습니다.
 *
 * 저장 형태: Redis 리스트 하나(`KEY`)에 최신 글이 앞(LPUSH)으로 쌓입니다.
 * 값은 JSON 문자열 하나이며, 삭제는 같은 문자열을 LREM으로 정확히 지웁니다.
 */

export type GuestbookEntry = {
  id: string;
  name: string;
  message: string;
  /** 인상 깊었던 작품 (선택) */
  artworkTitle: string | null;
  /** ISO 8601 */
  createdAt: string;
};

export type GuestbookStore = {
  url: string;
  token: string;
};

const KEY = "jeongeunseon:guestbook:entries:v1";
const MAX_STORED = 500;
export const MAX_LIST = 100;

/** 연결된 저장소의 REST 주소·토큰을 찾습니다. 없으면 null. */
export function getStore(): GuestbookStore | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

type RedisReply = { result?: unknown; error?: string };

async function redis(store: GuestbookStore, command: (string | number)[]): Promise<unknown> {
  const response = await fetch(store.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${store.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  const payload = (await response.json().catch(() => ({}))) as RedisReply;
  if (!response.ok || payload.error) {
    throw new Error(payload.error ?? `저장소 응답 오류 (${response.status})`);
  }
  return payload.result;
}

async function redisPipeline(
  store: GuestbookStore,
  commands: (string | number)[][],
): Promise<unknown[]> {
  const response = await fetch(`${store.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${store.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });

  const payload = (await response.json().catch(() => null)) as
    | { result?: unknown[]; error?: string }[]
    | RedisReply
    | null;

  if (!response.ok) {
    throw new Error(`저장소 응답 오류 (${response.status})`);
  }
  if (!Array.isArray(payload)) {
    throw new Error((payload as RedisReply | null)?.error ?? "저장소 응답을 읽지 못했습니다.");
  }
  for (const item of payload) {
    if (item?.error) throw new Error(item.error);
  }
  return payload.map((item) => item?.result);
}

function parseEntry(raw: unknown): GuestbookEntry | null {
  if (typeof raw !== "string") return null;
  try {
    const value = JSON.parse(raw) as Partial<GuestbookEntry>;
    if (typeof value.id !== "string" || typeof value.name !== "string") return null;
    if (typeof value.message !== "string" || typeof value.createdAt !== "string") return null;
    return {
      id: value.id,
      name: value.name,
      message: value.message,
      artworkTitle: typeof value.artworkTitle === "string" ? value.artworkTitle : null,
      createdAt: value.createdAt,
    };
  } catch {
    return null;
  }
}

/** 최신순 목록 (최대 MAX_LIST개) */
export async function listEntries(store: GuestbookStore, limit = MAX_LIST): Promise<GuestbookEntry[]> {
  const result = await redis(store, ["LRANGE", KEY, 0, Math.max(0, limit - 1)]);
  if (!Array.isArray(result)) return [];
  return result.map(parseEntry).filter((entry): entry is GuestbookEntry => entry !== null);
}

/** 새 글을 맨 앞에 저장하고, 오래된 글은 잘라 냅니다. */
export async function addEntry(store: GuestbookStore, entry: GuestbookEntry): Promise<void> {
  await redisPipeline(store, [
    ["LPUSH", KEY, JSON.stringify(entry)],
    ["LTRIM", KEY, 0, MAX_STORED - 1],
  ]);
}

/** id가 같은 글을 지웁니다. 지웠으면 true. */
export async function deleteEntry(store: GuestbookStore, id: string): Promise<boolean> {
  const result = await redis(store, ["LRANGE", KEY, 0, MAX_STORED - 1]);
  if (!Array.isArray(result)) return false;

  const raw = result.find((item) => {
    const entry = parseEntry(item);
    return entry?.id === id;
  });

  if (typeof raw !== "string") return false;

  const removed = await redis(store, ["LREM", KEY, 1, raw]);
  return typeof removed === "number" ? removed > 0 : false;
}

/** 요청 본문을 정리합니다 — 앞뒤 공백·제어문자·HTML 태그 제거. */
export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<\s*(script|style)[\s\S]*?<\s*\/\s*\1\s*>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, maxLength)
    .trim();
}

export function newEntryId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
