"use client";

import { ChevronRight, Menu, Search, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { NavEntry, NavLink } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { MethodBadge } from "./method-badge";
import { ThemeToggle } from "./theme-toggle";

type Props = { nav: NavEntry[]; siteName: string };

export function Sidebar({ nav, siteName }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const ids = useMemo(
    // Only ids that have a sidebar link, so there's always something to highlight.
    () => nav.flatMap((e) => (e.type === "group" ? e.items.map((i) => i.id) : [e.link.id])),
    [nav],
  );
  const active = useActiveSection(ids);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  /** Close the drawer and give focus back to the menu button. */
  const dismiss = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  // While the drawer is open: Escape closes it, Tab stays inside it, the page behind doesn't scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      // Escape in a filled-in filter just clears it (the browser does that); otherwise close.
      const inFilledInput = e.target instanceof HTMLInputElement && e.target.value !== "";
      if (e.key === "Escape" && !inFilledInput) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Close when the window grows to desktop width (e.g. rotating a tablet).
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setMobileOpen(false);
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-sidebar lg:flex">
        <SidebarHeader siteName={siteName} />
        <NavTree nav={nav} active={active} />
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/85 px-4 backdrop-blur lg:hidden">
        <Logo siteName={siteName} />
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div ref={drawerRef} className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={dismiss} />
          <div id="mobile-nav" className="absolute inset-y-0 left-0 flex w-[min(20rem,85vw)] flex-col bg-sidebar shadow-xl">
            <div className="flex h-14 items-center border-b border-border px-4">
              <Logo siteName={siteName} onClick={() => setMobileOpen(false)} />
              <button
                type="button"
                autoFocus
                onClick={dismiss}
                aria-label="Close navigation"
                className="ml-auto inline-flex size-8 items-center justify-center rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <NavTree nav={nav} active={active} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

function Logo({ siteName, onClick }: { siteName: string; onClick?: () => void }) {
  return (
    <a href="#" onClick={onClick} className="flex items-center gap-2 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-accent">
      {/* Replace with your own logo, e.g. <Image src="/logo.svg" ... /> */}
      <span className="grid size-7 place-items-center rounded-lg bg-accent text-xs font-bold text-accent-foreground" aria-hidden>
        {siteName.charAt(0)}
      </span>
      {siteName}
    </a>
  );
}

function SidebarHeader({ siteName }: { siteName: string }) {
  return (
    <div className="flex h-16 shrink-0 items-center justify-between px-5">
      <Logo siteName={siteName} />
      <ThemeToggle />
    </div>
  );
}

function NavTree({ nav, active, onNavigate }: { nav: NavEntry[]; active: string | null; onNavigate?: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const q = query.trim().toLowerCase();

  // Press "/" anywhere to jump to the filter.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || target.closest("input, textarea, [contenteditable]")) return;
      if (!inputRef.current?.offsetParent) return; // not visible (other breakpoint)
      e.preventDefault();
      inputRef.current.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const matches = (l: NavLink) => !q || l.title.toLowerCase().includes(q) || l.method?.toLowerCase() === q;
  const filtered = nav
    .map((e): NavEntry | null => {
      if (e.type === "link") return matches(e.link) ? e : null;
      if (!q || e.title.toLowerCase().includes(q)) return e;
      const items = e.items.filter(matches);
      return items.length ? { ...e, items } : null;
    })
    .filter((e): e is NavEntry => e !== null);

  return (
    <>
      <div className="px-4 pt-4 pb-2 lg:pt-0">
        <label className="relative block">
          <span className="sr-only">Filter sections</span>
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter…"
            className="h-8 w-full rounded-md border border-border bg-background pr-8 pl-8 text-sm placeholder:text-muted-foreground focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
          />
          <kbd className="pointer-events-none absolute top-1/2 right-2 hidden -translate-y-1/2 rounded border border-border px-1 font-mono text-[0.625rem] text-muted-foreground lg:block">
            /
          </kbd>
        </label>
      </div>
      <nav aria-label="Documentation" className="flex-1 overflow-y-auto px-3 pt-2 pb-8">
        {filtered.length === 0 && <p className="px-2 py-4 text-sm text-muted-foreground">No sections match “{query}”.</p>}
        <ul className="space-y-0.5">
          {filtered.map((e) =>
            e.type === "link" ? (
              <li key={e.link.id}>
                <NavItem link={e.link} active={active === e.link.id} onNavigate={onNavigate} />
              </li>
            ) : (
              <NavGroup key={e.id} group={e} active={active} forceOpen={!!q} onNavigate={onNavigate} />
            ),
          )}
        </ul>
      </nav>
    </>
  );
}

function NavGroup({
  group,
  active,
  forceOpen,
  onNavigate,
}: {
  group: Extract<NavEntry, { type: "group" }>;
  active: string | null;
  forceOpen: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(true);
  const expanded = open || forceOpen;
  const listId = useId();

  return (
    <li className="pt-4">
      <button
        type="button"
        onClick={() => !forceOpen && setOpen(!open)}
        aria-expanded={expanded}
        aria-disabled={forceOpen || undefined}
        aria-controls={listId}
        className="flex w-full items-center gap-1 rounded-md px-2 py-1 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent"
      >
        {group.title}
        <ChevronRight className={cn("ml-auto size-3.5 transition-transform", expanded && "rotate-90")} aria-hidden />
      </button>
      {expanded && (
        <ul id={listId} className="mt-1 space-y-0.5">
          {group.items.map((l) => (
            <li key={l.id}>
              <NavItem link={l} active={active === l.id} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function NavItem({ link, active, onNavigate }: { link: NavLink; active: boolean; onNavigate?: () => void }) {
  return (
    <a
      href={`#${link.id}`}
      onClick={onNavigate}
      aria-current={active ? "location" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent",
        active ? "bg-accent/10 font-medium text-accent" : "text-foreground/75 hover:bg-muted hover:text-foreground",
      )}
    >
      <span className="min-w-0 flex-1 truncate">{link.title}</span>
      {link.method && <MethodBadge method={link.method} size="sm" />}
    </a>
  );
}

/** Tracks which section is currently at the top of the viewport (scroll-spy). */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;

    const update = () => {
      const offset = window.innerHeight * 0.25;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top - offset <= 0) current = el.id;
        else break;
      }
      // At the very bottom, highlight the last section even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = els[els.length - 1].id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return active;
}
