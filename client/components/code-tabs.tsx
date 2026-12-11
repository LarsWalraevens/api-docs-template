"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { useSyncExternalStore } from "react";
import { CopyButton } from "./copy-button";

export type RenderedSample = { label: string; code: string; html: string };

/*
 * Tab choices are remembered as a most-recent-first list of labels, shared by every code card.
 * Each card shows the most recent label it has. So picking "C#" switches every request card,
 * and later picking "422" in a response card doesn't undo that (request cards have no "422").
 */
const KEY = "api-docs:tab-preference";
const EVENT = "api-docs:tab-preference";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  // Another tab changed the preference: drop the in-memory copy and re-read storage.
  const onStorage = () => {
    memory = null;
    cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}
// In-memory copy, so tab switching still works when storage is blocked (e.g. strict privacy settings).
let memory: string | null = null;

function readRaw() {
  if (memory !== null) return memory;
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function parse(raw: string | null): string[] {
  try {
    const list = JSON.parse(raw ?? "[]");
    return Array.isArray(list) ? list.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
function remember(label: string) {
  const list = [label, ...parse(readRaw()).filter((l) => l !== label)].slice(0, 20);
  memory = JSON.stringify(list);
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

const cardClass = "overflow-hidden rounded-xl border border-code-border bg-code-panel text-code-foreground shadow-lg shadow-black/10";
const headerClass = "flex items-center gap-3 border-b border-code-border bg-white/[0.03] pr-2 pl-4";
const copyClass = "text-code-muted hover:bg-white/10 hover:text-code-foreground";

function Title({ children }: { children: string }) {
  return <p className="min-w-0 truncate py-2.5 text-xs font-medium text-code-muted">{children}</p>;
}

export function CodeTabs({ title, samples }: { title: string; samples: RenderedSample[] }) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  if (samples.length === 0) return null;

  // One sample: plain content, no tab semantics.
  if (samples.length === 1) {
    const s = samples[0];
    return (
      <div className={cardClass}>
        <div className={headerClass}>
          <Title>{title}</Title>
          <span className="ml-auto text-xs text-code-muted">{s.label}</span>
          <CopyButton value={s.code} label={`Copy ${s.label} code`} className={copyClass} />
        </div>
        <div className="code-html" dangerouslySetInnerHTML={{ __html: s.html }} />
      </div>
    );
  }

  const labels = samples.map((s) => s.label);
  const value = parse(raw).find((l) => labels.includes(l)) ?? labels[0];
  const current = samples.find((s) => s.label === value) ?? samples[0];

  return (
    <Tabs.Root value={value} onValueChange={remember} className={cardClass}>
      <div className={headerClass}>
        <Title>{title}</Title>
        <Tabs.List aria-label={title} className="-mb-px ml-auto flex gap-1 overflow-x-auto">
          {samples.map((s) => (
            <Tabs.Trigger
              key={s.label}
              value={s.label}
              className="border-b-2 border-transparent px-2 py-2.5 text-xs font-medium whitespace-nowrap text-code-muted transition-colors hover:text-code-foreground focus-visible:outline-2 focus-visible:outline-accent data-[state=active]:border-accent data-[state=active]:text-code-foreground"
            >
              {s.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <CopyButton value={current.code} label={`Copy ${current.label} code`} className={copyClass} />
      </div>
      {samples.map((s) => (
        <Tabs.Content key={s.label} value={s.label} className="focus-visible:outline-2 focus-visible:outline-accent">
          <div className="code-html" dangerouslySetInnerHTML={{ __html: s.html }} />
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
