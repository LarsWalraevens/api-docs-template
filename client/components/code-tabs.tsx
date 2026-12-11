"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { useSyncExternalStore } from "react";
import { CopyButton } from "./copy-button";

export type RenderedSample = { label: string; code: string; html: string };

// The reader's preferred tab (e.g. "cURL") is shared by every code card and remembered across visits.
const KEY = "api-docs:preferred-tab";
const EVENT = "api-docs:preferred-tab";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function getPreferred() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function setPreferred(label: string) {
  try {
    localStorage.setItem(KEY, label);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function CodeTabs({ title, samples }: { title: string; samples: RenderedSample[] }) {
  const preferred = useSyncExternalStore(subscribe, getPreferred, () => null);
  const labels = samples.map((s) => s.label);
  const value = preferred && labels.includes(preferred) ? preferred : labels[0];
  const single = samples.length === 1;
  const current = samples.find((s) => s.label === value) ?? samples[0];

  return (
    <Tabs.Root
      value={value}
      onValueChange={setPreferred}
      className="overflow-hidden rounded-xl border border-code-border bg-code-panel text-code-foreground shadow-lg shadow-black/10"
    >
      <div className="flex items-center gap-3 border-b border-code-border bg-white/[0.03] pr-2 pl-4">
        <h4 className="min-w-0 truncate py-2.5 text-xs font-medium text-code-muted">{title}</h4>
        {!single && (
          <Tabs.List aria-label={`${title} language`} className="-mb-px ml-auto flex gap-1 overflow-x-auto">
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
        )}
        {single && <span className="ml-auto text-xs text-code-muted">{samples[0].label}</span>}
        <CopyButton
          value={current.code}
          label={`Copy ${current.label} code`}
          className="text-code-muted hover:bg-white/10 hover:text-code-foreground"
        />
      </div>
      {samples.map((s) => (
        <Tabs.Content key={s.label} value={s.label} className="focus-visible:outline-2 focus-visible:outline-accent">
          <div className="code-html" dangerouslySetInnerHTML={{ __html: s.html }} />
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
