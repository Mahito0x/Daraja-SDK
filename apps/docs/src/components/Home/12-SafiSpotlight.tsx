"use client";

import { cn } from "@/lib/utils";
import {
  ArrowRight,
  ExternalLink,
  EyeOff,
  FileText,
  ListFilter,
  MousePointerClick,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const SAFI_PAGE = "/safi";
const SAFI_EMBED = `${SAFI_PAGE}?embed=1`;

// The page renders at this size, then gets scaled down to fit the card.
const DESKTOP = { w: 1280, h: 800 };
// Below this card width the page renders 1:1 in its own mobile layout instead.
const SMALL = 640;
const MOBILE_H = 560;

const FEATURES = [
  { icon: EyeOff, label: "Private browser processing" },
  { icon: FileText, label: "Official M-Pesa PDF statements" },
  { icon: ListFilter, label: "Searchable transaction insights" },
  { icon: Share2, label: "PDF reports & shareable recaps" },
];

type FrameSize = { w: number; h: number; scale: number };

function LiveFrame() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<FrameSize | null>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const node = box.current;
    if (!node) return;

    const measure = (width: number) => {
      if (width <= 0) return;
      setSize(
        width < SMALL
          ? { w: width, h: MOBILE_H, scale: 1 }
          : { w: DESKTOP.w, h: DESKTOP.h, scale: width / DESKTOP.w },
      );
    };

    const resize = new ResizeObserver(([entry]) => {
      if (entry) measure(entry.contentRect.width);
    });
    resize.observe(node);

    // Only load the live page once the card is near the viewport.
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          view.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    view.observe(node);

    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!interactive) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInteractive(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [interactive]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-muted/50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-destructive/70 ring-1 ring-foreground/10" />
          <span className="size-3 rounded-full bg-muted-foreground/70 ring-1 ring-foreground/10" />
          <span className="size-3 rounded-full bg-primary/70 ring-1 ring-foreground/10" />
        </div>

        <a
          href={SAFI_PAGE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Safi in a new tab"
          className="group mx-auto flex h-6 w-fit max-w-full items-center justify-center gap-1.5 rounded-md border border-border bg-background px-2.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="truncate">daraja.lumierelabs.xyz/safi</span>
          <ExternalLink className="size-3 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
        </a>

        {interactive ? (
          <button
            type="button"
            onClick={() => setInteractive(false)}
            className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-foreground transition-colors hover:bg-accent"
          >
            Done
          </button>
        ) : (
          <span className="w-[42px]" aria-hidden="true" />
        )}
      </div>

      {/* Live page */}
      <div
        ref={box}
        className="relative aspect-[8/5] w-full overflow-hidden bg-muted/40"
        style={size ? { height: size.h * size.scale } : undefined}
      >
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-muted/60 motion-reduce:animate-none"
          />
        )}

        {visible && size && (
          <iframe
            src={SAFI_EMBED}
            title="Live preview of the Safi M-Pesa statement analyzer"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setLoaded(true)}
            tabIndex={interactive ? 0 : -1}
            className={cn(
              "absolute left-0 top-0 max-w-none origin-top-left border-0 bg-background transition-opacity duration-500",
              loaded ? "opacity-100" : "opacity-0",
              !interactive && "pointer-events-none",
            )}
            style={{
              width: size.w,
              height: size.h,
              transform: `scale(${size.scale})`,
            }}
          />
        )}

        {/* Stops the preview from trapping page scroll until you opt in */}
        {!interactive && (
          <button
            type="button"
            onClick={() => setInteractive(true)}
            aria-label="Interact with the live preview"
            className="group/overlay absolute inset-0 z-10 flex items-end justify-center bg-gradient-to-t from-background/40 via-transparent to-transparent pb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/90 px-4 py-2 text-xs font-semibold text-foreground shadow-lg backdrop-blur transition-transform group-hover/overlay:-translate-y-0.5">
              <MousePointerClick className="size-3.5 text-primary" />
              Click to interact
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

function SafiSpotlight() {
  return (
    <section className="relative overflow-x-clip py-16 sm:py-24">
      {/* Soft glow, no hard edges, so it blends into neighbouring sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[420px] w-[720px] max-w-full -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] dark:bg-primary/15"
      />

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Copy */}
          <div className="space-y-6 lg:col-span-5">
            <Badge
              variant="outline"
              className="h-auto gap-2 rounded-full border-border bg-background/70 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary backdrop-blur"
            >
              <span className="size-1.5 rounded-full bg-primary" />
              Built with Daraja SDK
            </Badge>

            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Your M-Pesa statement,{" "}
              <span className="text-primary">finally readable.</span>
            </h2>

            <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              Safi is a private, browser-based M-PESA statement analyzer. Drop
              in your PDF and get cash flow, spending breakdowns and top
              contacts in seconds. Nothing is uploaded and nothing leaves your
              device.
            </p>

            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {FEATURES.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 text-sm text-foreground"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary shadow-xs">
                    <Icon className="size-4" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button
                nativeButton={false}
                render={<Link href="/safi" />}
                className="group h-11 rounded-xl px-5 font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Launch Safi Analyzer
                <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-0.5" />
              </Button>
              <span className="text-xs text-muted-foreground">
                Free · No sign-up · Try the demo data first
              </span>
            </div>
          </div>

          {/* Live preview */}
          <div className="relative lg:col-span-7">
            <LiveFrame />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SafiSpotlight;
