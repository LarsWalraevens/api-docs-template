import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "./site-config";

export const metadata: Metadata = {
  title: `Page not found · ${siteConfig.name}`,
};

/** Shown for unknown URLs. The static export writes it to `out/404.html`. */
export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <main id="content" className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <p className="font-mono text-sm font-medium text-accent">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Page not found</h1>
        <p className="mt-4 max-w-md text-pretty text-muted-foreground">
          This page doesn&apos;t exist. The {siteConfig.name} documentation is all on one page, so the section you
          want is probably there.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to the documentation
        </Link>
      </main>
    </div>
  );
}
