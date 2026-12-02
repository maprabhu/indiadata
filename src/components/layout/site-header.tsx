"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/layout/brand-mark";
import { Icon } from "@/components/ui/icon";
import { primaryNav, site } from "@/config/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Deriving `open` from the pathname closes the drawer on navigation without an
  // effect that sets state after render.
  const open = openFor === pathname;

  function setOpen(next: boolean) {
    setOpenFor(next ? pathname : null);
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenFor(null);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a");
    firstLink?.focus();

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg"
        >
          <BrandMark />
          <span className="text-lg font-semibold tracking-tight text-ink-900">
            {site.name}
          </span>
          <span className="hidden rounded-full border border-border bg-bg-50 px-2 py-0.5 text-[11px] font-medium text-muted-600 sm:inline-block">
            Preview
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive(item.href)
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "font-medium text-muted-600 hover:bg-bg-50 hover:text-ink-900",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden sm:block">
          <Link
            href="/explore"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Explore datasets
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-ink-700 hover:bg-bg-50 lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      <div
        id="mobile-navigation"
        ref={panelRef}
        hidden={!open}
        className="border-t border-border bg-surface lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6">
          <ul className="flex flex-col gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-lg px-3 py-2 text-sm",
                    isActive(item.href)
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "font-medium text-muted-600 hover:bg-bg-50 hover:text-ink-900",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/explore"
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Explore datasets
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </li>
          </ul>
          <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-muted-600">
            {site.independence}
          </p>
        </nav>
      </div>
    </header>
  );
}
