"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { units } from "@/content/units";
import { lockScroll } from "@/lib/hooks/scrollLock";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import { generalWaUrl } from "@/lib/whatsapp";
import { useBooking } from "./booking/BookingProvider";
import { prefetchCalendar } from "./booking/BookingLink";
import { Icon } from "./Icon";
import { useHeaderTone } from "./useHeaderTone";

const EASE = "cubic-bezier(.4,0,.2,1)";

/** Halaman aktif dari href menu ('/unit#harga' -> '/unit'). */
const pageOf = (href: string) => href.split("#")[0] || "/";

/** Header pill kaca mengambang dan panel menu (PRD 3.1, 4.6). */
export function Header() {
  const pathname = usePathname();
  const { menuOpen: open, setMenuOpen, open: openBooking } = useBooking();
  const scrolledTone = useHeaderTone();
  const dark = open || scrolledTone === "dark";
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  const close = useCallback(
    (refocus: boolean) => {
      setMenuOpen(false);
      if (refocus) btn.current?.focus({ preventScroll: true });
    },
    [setMenuOpen],
  );

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const t = window.setTimeout(
      () => firstLink.current?.focus({ preventScroll: true }),
      60,
    );
    return () => {
      window.clearTimeout(t);
      lockScroll(false);
    };
  }, [open]);

  // Pindah halaman menutup panel.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  const onEscape = useCallback(() => close(true), [close]);
  useFocusTrap(wrap, open, onEscape);

  const linkProps = (href: string) => ({
    href,
    onClick: () => close(false),
    "aria-current":
      pageOf(href) === pathname && !href.includes("#")
        ? ("page" as const)
        : undefined,
  });

  return (
    <div ref={wrap} className="motion-instant">
      <div
        aria-hidden="true"
        onClick={() => close(true)}
        className="fixed inset-0 z-[55] bg-black/55"
        style={{
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          transition: open
            ? `opacity .3s ${EASE}`
            : `opacity .3s ${EASE}, visibility 0s linear .3s`,
        }}
      />
      <header className="pointer-events-none fixed inset-x-0 top-6 z-[60] flex justify-center lg:top-8">
        <div
          className={`hdr-pill pointer-events-auto flex h-[70px] w-[calc(100%-48px)] max-w-[536px] items-center justify-between gap-4 rounded-[36px] border pr-[13px] pl-6 backdrop-blur-[30px] lg:pl-8 ${dark ? "is-dark" : ""}`}
          style={{
            background: dark
              ? "linear-gradient(rgba(255,255,255,0.14), rgba(255,255,255,0.14)), rgba(15,23,42,0.3)"
              : "rgba(0,0,0,0.15)",
            color: dark ? "#FFFFFF" : "#0F172A",
            borderColor: dark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.06)",
            transition: `background .3s ${EASE}, color .3s ${EASE}, border-color .3s ${EASE}`,
          }}
        >
          <Link
            href="/"
            aria-label={ui.homeAria}
            className="flex items-center font-display text-[21px] leading-none font-extrabold tracking-[-0.03em] text-inherit no-underline"
          >
            {site.name}
          </Link>
          <button
            ref={btn}
            type="button"
            onClick={() => (open ? close(false) : setMenuOpen(true))}
            aria-expanded={open}
            aria-controls="menu-singgah"
            aria-label={open ? ui.menu.close : ui.menu.open}
            className="relative size-11 cursor-pointer rounded-full border-0 bg-transparent p-0 text-inherit"
          >
            <Icon
              name="menu"
              size={24}
              className="absolute top-2.5 left-2.5"
              style={{
                opacity: open ? 0 : 1,
                transform: open ? "rotate(-90deg) scale(0.6)" : "none",
                transition: `opacity .2s ${EASE}, transform .3s ${EASE}`,
              }}
            />
            <Icon
              name="close"
              size={24}
              strokeWidth={2}
              className="absolute top-2.5 left-2.5"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "none" : "rotate(90deg) scale(0.6)",
                transition: `opacity .2s ${EASE}, transform .3s ${EASE}`,
              }}
            />
          </button>
        </div>
      </header>

      <nav
        id="menu-singgah"
        aria-label={ui.menu.label}
        inert={!open}
        className="mn fixed top-24 left-1/2 z-[60] max-h-[calc(100vh-112px)] w-[calc(100%-48px)] max-w-[536px] overflow-auto rounded-[36px] border border-white/10 px-8 pt-8 pb-10 text-white backdrop-blur-[30px] lg:top-[104px] lg:max-h-[calc(100vh-128px)] lg:px-[60px] lg:pt-[60px]"
        style={{
          background:
            "linear-gradient(rgba(255,255,255,0.14), rgba(255,255,255,0.14)), rgba(15,23,42,0.3)",
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          transform: open
            ? "translate(-50%, 0)"
            : "translate(-50%, -12px) scale(0.98)",
          transition: open
            ? "opacity .22s ease, transform .22s ease"
            : "opacity .22s ease, transform .22s ease, visibility 0s linear .22s",
        }}
      >
        <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-x-8 lg:gap-y-7">
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {ui.menu.main.map((m, i) => (
              <li key={m.href}>
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  {...linkProps(m.href)}
                  className="menu-link font-display text-2xl leading-[1.3] font-extrabold tracking-[-0.01em] uppercase"
                >
                  {m.label}
                  {m.countUnits && (
                    <span className="text-[13px] font-bold tracking-normal">
                      ({units.length})
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 pt-1">
            {ui.menu.sub.map((m) => (
              <li key={m.href}>
                <Link
                  {...linkProps(m.href)}
                  className="menu-link font-display text-lg leading-[1.3] font-bold"
                >
                  {m.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={generalWaUrl(site)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => close(false)}
                className="menu-link font-display text-lg leading-[1.3] font-bold"
              >
                {ui.askWa}
              </a>
            </li>
          </ul>
        </div>
        <a
          href="#booking"
          onMouseEnter={prefetchCalendar}
          onFocus={prefetchCalendar}
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            openBooking(null, btn.current);
          }}
          className="btn mt-8 flex min-h-[52px] w-full"
        >
          <Icon name="calendar" />
          {ui.cta}
        </a>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.14] pt-[22px]">
          <span className="text-[11px] font-semibold tracking-[0.12em] text-white/72 uppercase">
            {ui.menu.follow}
          </span>
          <span className="flex gap-2">
            <a
              href={site.contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-white/22 px-3.5 text-[13px] font-semibold text-white no-underline transition-colors hover:border-white/50"
            >
              {ui.menu.instagram}
            </a>
            <a
              href={generalWaUrl(site)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-white/22 px-3.5 text-[13px] font-semibold text-white no-underline transition-colors hover:border-white/50"
            >
              {ui.menu.whatsapp}
            </a>
          </span>
        </div>
      </nav>
    </div>
  );
}
