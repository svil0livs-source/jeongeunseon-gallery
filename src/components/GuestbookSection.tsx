"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Entry = {
  id: string;
  name: string;
  message: string;
  artworkTitle: string | null;
  createdAt: string;
};

type Status = { kind: "error" | "success" | "info"; text: string } | null;

const NAME_MAX = 30;
const MESSAGE_MAX = 500;
const ARTWORK_MAX = 40;
const OTHER = "__other__";

/** 인상 깊었던 작품 — 대표작과 세 갈래, 그리고 직접 입력 */
const artworkOptions = [
  { value: "", label: "선택하지 않음" },
  { value: "《사과》", label: "사과" },
  { value: "《딸, 엄마》", label: "딸, 엄마" },
  { value: "《어느새 여기까지》", label: "어느새 여기까지" },
  { value: "《도약》", label: "도약" },
  { value: "아크릴화 그 외", label: "아크릴화 그 외" },
  { value: "스케치북 · 어반 스케치", label: "스케치북 · 어반 스케치" },
  { value: "여행기 · 일기", label: "여행기 · 일기" },
  { value: OTHER, label: "직접 입력" },
];

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}. ${get("month")}. ${get("day")}`;
}

function LockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 14 14" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="2.6" y="6.2" width="8.8" height="6.3" rx="0.8" />
      <path d="M4.6 6.2V4.4a2.4 2.4 0 0 1 4.8 0v1.8" />
    </svg>
  );
}

export default function GuestbookSection() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<Status>(null);
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [artworkChoice, setArtworkChoice] = useState("");
  const [artworkCustom, setArtworkCustom] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminKey, setAdminKey] = useState("");
  const [adminDraft, setAdminDraft] = useState("");
  const [adminError, setAdminError] = useState<string | null>(null);
  const [adminBusy, setAdminBusy] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const honeypotRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async (key?: string) => {
    try {
      const response = await fetch("/api/guestbook", {
        headers: key ? { "x-admin-key": key } : undefined,
        cache: "no-store",
      });
      const data = (await response.json()) as {
        configured?: boolean;
        admin?: boolean;
        entries?: Entry[];
      };
      setConfigured(Boolean(data.configured));
      setEntries(Array.isArray(data.entries) ? data.entries : []);
      return data;
    } catch {
      setConfigured(false);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const response = await fetch("/api/guestbook", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = (await response.json()) as {
          configured?: boolean;
          entries?: Entry[];
        };
        setConfigured(Boolean(data.configured));
        setEntries(Array.isArray(data.entries) ? data.entries : []);
      } catch {
        if (!controller.signal.aborted) setConfigured(false);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  const artworkTitle = useMemo(() => {
    if (artworkChoice === OTHER) return artworkCustom.trim();
    return artworkChoice;
  }, [artworkChoice, artworkCustom]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName) {
      setStatus({ kind: "error", text: "성함을 적어 주세요." });
      return;
    }
    if (trimmedMessage.length < 2) {
      setStatus({ kind: "error", text: "남기실 말씀을 두 글자 이상 적어 주세요." });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          message: trimmedMessage,
          artworkTitle: artworkTitle || null,
          website,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        entry?: Entry;
        error?: string;
      };

      if (!response.ok) {
        setStatus({
          kind: "info",
          text: data.error ?? "말씀을 남기지 못했습니다. 잠시 후 다시 시도해 주세요.",
        });
        if (data.configured === false) setConfigured(false);
        return;
      }

      if (data.entry) {
        setEntries((current) => [data.entry as Entry, ...current.filter((e) => e.id !== data.entry?.id)]);
      }
      setName("");
      setMessage("");
      setArtworkChoice("");
      setArtworkCustom("");
      setStatus({ kind: "success", text: "말씀을 남겼습니다. 고맙습니다." });
      void load(adminKey || undefined);
    } catch {
      setStatus({ kind: "info", text: "말씀을 남기지 못했습니다. 잠시 후 다시 시도해 주세요." });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAdminLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (adminBusy) return;
    const key = adminDraft.trim();
    if (!key) {
      setAdminError("비밀번호를 입력해 주세요.");
      return;
    }
    setAdminBusy(true);
    setAdminError(null);
    try {
      const response = await fetch("/api/guestbook", {
        headers: { "x-admin-key": key },
        cache: "no-store",
      });
      const data = (await response.json().catch(() => ({}))) as { admin?: boolean };
      if (response.ok && data.admin) {
        setAdminKey(key);
        setAdminDraft("");
        setAdminOpen(false);
        setStatus(null);
        await load(key);
      } else {
        setAdminError("비밀번호가 맞지 않습니다.");
      }
    } catch {
      setAdminError("확인하지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleDelete(entry: Entry) {
    if (!adminKey || deletingId) return;
    const ok = window.confirm(`'${entry.name}' 님의 방명록을 지울까요? 되돌릴 수 없습니다.`);
    if (!ok) return;

    setDeletingId(entry.id);
    try {
      const response = await fetch("/api/guestbook", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", "x-admin-key": adminKey },
        body: JSON.stringify({ id: entry.id }),
      });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (response.ok && data.ok) {
        setEntries((current) => current.filter((item) => item.id !== entry.id));
      } else if (response.status === 401) {
        setAdminKey("");
        setStatus({ kind: "error", text: data.error ?? "관리자 비밀번호가 맞지 않습니다." });
      } else {
        setStatus({ kind: "error", text: data.error ?? "지우지 못했습니다." });
      }
    } catch {
      setStatus({ kind: "error", text: "지우지 못했습니다. 잠시 후 다시 시도해 주세요." });
    } finally {
      setDeletingId(null);
    }
  }

  const noteCount = entries.length;

  return (
    <section id="guestbook" className="bg-bone">
      <div className="mx-auto max-w-[1680px] px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-4">
          <p className="eyebrow">Guestbook</p>
          <p className="eyebrow tabular-nums">
            {loading ? "—" : noteCount > 0 ? `${String(noteCount).padStart(2, "0")} Notes` : "Leave a Note"}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-y-8 lg:mt-14 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.12] tracking-[-0.03em] text-ink">
              방명록
            </h2>
            <p className="display mt-2 text-[clamp(1.5rem,2.4vw,2rem)] text-ink-mute italic">
              Guestbook
            </p>
          </div>

          <p className="col-span-12 max-w-[42ch] text-[12px] leading-[2] text-ink-soft lg:col-span-5 lg:col-start-8 lg:justify-self-end">
            갤러리를 찾아 주신 마음을 한 줄 남겨 주세요. 남겨 주신 글은 작가에게 그대로 전해집니다.
            로그인 없이 성함과 말씀만 적으시면 됩니다.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-y-14 border-t border-line pt-10 lg:mt-16 lg:gap-x-8 lg:pt-12">
          {/* ── 작성 폼 ─────────────────────────────────────── */}
          <div className="col-span-12 lg:col-span-5">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
              <div>
                <label htmlFor="guestbook-name" className="eyebrow block">
                  성함
                </label>
                <input
                  id="guestbook-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value.slice(0, NAME_MAX))}
                  maxLength={NAME_MAX}
                  autoComplete="name"
                  placeholder="성함을 적어 주세요"
                  className="mt-2.5 w-full border-b border-line-strong bg-transparent pb-2 font-serif text-[15px] text-ink placeholder:text-ink-mute/70 focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="guestbook-artwork" className="eyebrow block">
                  인상 깊었던 작품 <span className="normal-case tracking-normal text-ink-mute">(선택)</span>
                </label>
                <div className="relative mt-2.5">
                  <select
                    id="guestbook-artwork"
                    name="artworkTitle"
                    value={artworkChoice}
                    onChange={(event) => setArtworkChoice(event.target.value)}
                    className="w-full appearance-none border-b border-line-strong bg-transparent pb-2 pr-6 font-serif text-[15px] text-ink focus:border-ink focus:outline-none"
                  >
                    {artworkOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 bottom-2.5 text-[10px] text-ink-mute"
                  >
                    ▾
                  </span>
                </div>
                {artworkChoice === OTHER && (
                  <input
                    type="text"
                    value={artworkCustom}
                    onChange={(event) => setArtworkCustom(event.target.value.slice(0, ARTWORK_MAX))}
                    maxLength={ARTWORK_MAX}
                    aria-label="작품 이름 직접 입력"
                    placeholder="작품 이름을 적어 주세요"
                    className="mt-3 w-full border-b border-line bg-transparent pb-2 font-serif text-[14px] text-ink placeholder:text-ink-mute/70 focus:border-ink focus:outline-none"
                  />
                )}
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor="guestbook-message" className="eyebrow block">
                    남기실 말씀
                  </label>
                  <span className="text-[9px] tracking-[0.18em] text-ink-mute tabular-nums">
                    {message.length} / {MESSAGE_MAX}
                  </span>
                </div>
                <textarea
                  id="guestbook-message"
                  name="message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value.slice(0, MESSAGE_MAX))}
                  maxLength={MESSAGE_MAX}
                  rows={5}
                  placeholder="오래 바라본 것들, 또는 남기고 싶은 한마디"
                  className="mt-2.5 w-full resize-none border-b border-line-strong bg-transparent pb-2 font-serif text-[14.5px] leading-[1.9] text-ink placeholder:text-ink-mute/70 focus:border-ink focus:outline-none"
                />
              </div>

              {/* honeypot — 화면에는 보이지 않습니다 */}
              <div ref={honeypotRef} aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
                <label htmlFor="guestbook-website">Website</label>
                <input
                  id="guestbook-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div className="flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-3 border border-ink bg-ink px-6 py-3.5 text-[9.5px] tracking-[0.28em] text-white uppercase transition-colors hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[13rem]"
                >
                  {submitting ? "남기는 중" : "방명록 남기기"}
                  <span aria-hidden="true">→</span>
                </button>

                {status && (
                  <p
                    role="status"
                    className={`text-[11.5px] leading-[1.9] ${
                      status.kind === "success" ? "text-ink" : "text-ink-soft"
                    }`}
                  >
                    {status.text}
                  </p>
                )}

                {configured === false && (
                  <p className="max-w-[34ch] text-[10.5px] leading-[1.9] text-ink-mute">
                    방명록 저장소 연결을 준비하고 있습니다. 연결이 끝나면 잠시 후 바로 남기실 수 있어요.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* ── 남겨 주신 글 ─────────────────────────────────── */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            {loading ? (
              <p className="text-[11px] tracking-[0.18em] text-ink-mute uppercase">불러오는 중</p>
            ) : entries.length === 0 ? (
              <div className="border-t border-line pt-5 pb-10">
                <p className="font-serif text-[15px] leading-[1.9] text-ink-soft">
                  아직 첫 번째 방명록이 없습니다.
                </p>
                <p className="mt-2 text-[11.5px] leading-[1.9] text-ink-mute">
                  이 갤러리에 처음 인사를 남기는 분이 되어 주세요.
                </p>
              </div>
            ) : (
              <ul className="border-t border-line">
                {entries.map((entry) => (
                  <li key={entry.id} className="border-b border-line py-6 first:pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                        <span className="font-serif text-[15px] tracking-[-0.01em] text-ink">
                          {entry.name}
                        </span>
                        {entry.artworkTitle && (
                          <span className="border border-line-strong px-2 py-0.5 text-[8.5px] tracking-[0.12em] text-ink-mute">
                            {entry.artworkTitle}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-4">
                        <time
                          dateTime={entry.createdAt}
                          className="text-[9px] tracking-[0.16em] text-ink-mute tabular-nums"
                        >
                          {formatDate(entry.createdAt)}
                        </time>
                        {adminKey && (
                          <button
                            type="button"
                            onClick={() => void handleDelete(entry)}
                            disabled={deletingId === entry.id}
                            className="text-[9px] tracking-[0.16em] text-ink-mute underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink disabled:opacity-50"
                          >
                            {deletingId === entry.id ? "지우는 중" : "삭제"}
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-line font-serif text-[14px] leading-[1.95] text-ink-soft">
                      {entry.message}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            {/* ── 관리자 ─────────────────────────────────────── */}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              {adminKey ? (
                <button
                  type="button"
                  onClick={() => {
                    setAdminKey("");
                    setAdminError(null);
                  }}
                  className="inline-flex items-center gap-2 text-[9px] tracking-[0.22em] text-ink-mute uppercase transition-colors hover:text-ink"
                >
                  <LockIcon />
                  관리자 모드 끄기
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAdminOpen((open) => !open);
                    setAdminError(null);
                  }}
                  aria-expanded={adminOpen}
                  className="inline-flex items-center gap-2 text-[9px] tracking-[0.22em] text-ink-mute uppercase transition-colors hover:text-ink"
                >
                  <LockIcon />
                  관리
                </button>
              )}
            </div>

            {adminOpen && !adminKey && (
              <form onSubmit={handleAdminLogin} className="mt-5 max-w-sm">
                <label htmlFor="guestbook-admin-key" className="eyebrow block">
                  관리자 비밀번호
                </label>
                <div className="mt-2 flex items-end gap-3">
                  <input
                    id="guestbook-admin-key"
                    type="password"
                    value={adminDraft}
                    onChange={(event) => setAdminDraft(event.target.value)}
                    autoComplete="current-password"
                    className="w-full border-b border-line-strong bg-transparent pb-2 text-[14px] text-ink focus:border-ink focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={adminBusy}
                    className="shrink-0 border-b border-ink pb-2 text-[9px] tracking-[0.2em] text-ink uppercase disabled:opacity-50"
                  >
                    확인
                  </button>
                </div>
                {adminError && (
                  <p role="alert" className="mt-3 text-[11px] text-ink-soft">
                    {adminError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
