"use client";

import { useCallback, useEffect, useState } from "react";

const nav = [
  { href: "#works", label: "Works" },
  { href: "#about", label: "About" },
  { href: "#detail", label: "Detail" },
  { href: "#exhibitions", label: "Exhibitions" },
  { href: "#guestbook", label: "Guestbook" },
  { href: "#contact", label: "Contact" },
];

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("no-scroll");
    };
  }, [menuOpen, closeMenu]);

  const dark = solid || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
        dark
          ? "border-white/10 bg-onyx/95 backdrop-blur-md"
          : "border-white/15 bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between px-5 sm:px-8 lg:h-[76px] lg:px-12">
        <a href="#top" className="flex items-baseline gap-2.5 text-white sm:gap-3">
          <span className="text-[10.5px] tracking-[0.3em] sm:text-[11.5px] sm:tracking-[0.36em]">
            JEONG EUN SEON
          </span>
          <span className="hidden text-[8.5px] tracking-[0.32em] text-white/55 sm:inline">
            ARTIST
          </span>
        </a>

        <nav
          aria-label="주요 메뉴"
          className="hidden items-center gap-5 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)] md:flex lg:gap-10"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[9.5px] tracking-[0.22em] text-white/85 uppercase transition-colors hover:text-white lg:text-[10px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="-mr-1 flex h-10 items-center px-1 text-[9.5px] tracking-[0.24em] text-white/80 uppercase md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* 모바일 메뉴 */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="h-[calc(100svh-4rem)] overflow-y-auto bg-onyx px-6 pt-10 pb-14 md:hidden"
      >
        <nav aria-label="모바일 메뉴" className="flex flex-col">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="flex items-baseline gap-5 border-b border-white/10 py-5 text-white"
            >
              <span className="w-6 text-[9px] tracking-[0.2em] text-white/35 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-[26px] leading-tight tracking-[-0.02em]">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <p className="mt-12 text-[9px] tracking-[0.3em] text-white/35 uppercase">
          Jeong Eun Seon · Acrylic on Canvas
        </p>
      </div>
    </header>
  );
}
