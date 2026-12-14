"use client";

import { cn } from "@/lib/utils";
import { ArrowRight, Minus } from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

type Support = true | false | "partial";
interface Cell {
  v: Support;
  note?: string;
}
interface Column {
  id: string;
  name: string;
  caption: string;
  highlight?: boolean;
}
interface Row {
  id: string;
  feature: string;
  hint?: string;
  values: Record<string, Cell>;
}
interface Section {
  id: string;
  title: string;
  rows: Row[];
}

const yes = (note?: string): Cell => ({ v: true, note });
const part = (note?: string): Cell => ({ v: "partial", note });
const no = (note?: string): Cell => ({ v: false, note });

const COLUMNS: Column[] = [
  {
    id: "daraja",
    name: "@lumierelabs/daraja",
    caption: "Modern TypeScript SDK",
    highlight: true,
  },
  { id: "fetch", name: "Manual Native Fetch", caption: "Raw HTTP requests" },
  { id: "legacy", name: "Legacy Node SDKs", caption: "Node-only packages" },
];

const SECTIONS: Section[] = [
  {
    id: "runtime",
    title: "Runtime & packaging",
    rows: [
      {
        id: "zero-deps",
        feature: "Zero runtime dependencies",
        hint: "Nothing extra to audit or patch",
        values: {
          daraja: yes("0 dependencies"),
          fetch: yes("0 dependencies"),
          legacy: no("Multiple deps"),
        },
      },
      {
        id: "edge",
        feature: "Edge & multi-runtime",
        hint: "Workers, Vercel Edge, Deno, Bun",
        values: {
          daraja: yes("Native web fetch"),
          fetch: yes("Native web fetch"),
          legacy: no("Node.js only"),
        },
      },
      {
        id: "module",
        feature: "ESM + CJS builds",
        hint: "Import or require, either works",
        values: {
          daraja: yes("Dual build"),
          fetch: yes("Nothing to bundle"),
          legacy: part("Varies by package"),
        },
      },
    ],
  },
  {
    id: "auth",
    title: "Authentication & time",
    rows: [
      {
        id: "oauth",
        feature: "OAuth 2.0 token caching & auto-refresh",
        hint: "Refreshed 60 seconds before expiry",
        values: {
          daraja: yes("Automatic in-memory"),
          fetch: part("Manual boilerplate"),
          legacy: part("Basic / manual"),
        },
      },
      {
        id: "eat",
        feature: "EAT (UTC+3) timestamp handling",
        hint: "No clock-drift rejections",
        values: {
          daraja: yes("Auto-normalized Date"),
          fetch: no("Raw string"),
          legacy: no("Raw string"),
        },
      },
      {
        id: "password",
        feature: "STK password & timestamp derivation",
        hint: "Base64 of shortcode + passkey + timestamp",
        values: {
          daraja: yes("Built in"),
          fetch: no("Hand-rolled"),
          legacy: part("Varies by package"),
        },
      },
    ],
  },
  {
    id: "payments",
    title: "Payments & callbacks",
    rows: [
      {
        id: "callback",
        feature: "Callback payload unwrapper",
        hint: "Flattens CallbackMetadata arrays",
        values: {
          daraja: yes("Clean key-value object"),
          fetch: no("Nested array parsing"),
          legacy: no("Nested array parsing"),
        },
      },
      {
        id: "preflight",
        feature: "Pre-flight request validation",
        hint: "Phone prefixes and callback URL format",
        values: {
          daraja: yes("Before any network call"),
          fetch: no("You write it"),
          legacy: part("Limited"),
        },
      },
      {
        id: "endpoints",
        feature: "STK Push, B2C, B2B, Dynamic QR",
        hint: "Typed request and response wrappers",
        values: {
          daraja: yes("Typed wrappers"),
          fetch: part("Build each request"),
          legacy: part("Coverage varies"),
        },
      },
      {
        id: "roadmap",
        feature: "Reversals & Account Balance",
        hint: "Plus generic B2C and B2B wrappers",
        values: {
          daraja: part("Next minor release"),
          fetch: part("Build it yourself"),
          legacy: part("Varies by package"),
        },
      },
    ],
  },
  {
    id: "dx",
    title: "Developer experience",
    rows: [
      {
        id: "types",
        feature: "End-to-end TypeScript definitions",
        hint: "Every request and response, typed",
        values: {
          daraja: yes("Strict types & inference"),
          fetch: no("Manual `any` casting"),
          legacy: part("Outdated types"),
        },
      },
      {
        id: "errors",
        feature: "Typed error handling",
        hint: "Safaricom error codes mapped",
        values: {
          daraja: yes("Documented per endpoint"),
          fetch: no("Raw status codes"),
          legacy: part("Generic errors"),
        },
      },
      {
        id: "docs",
        feature: "Field-level documentation",
        hint: "Defects in Safaricom's docs called out",
        values: {
          daraja: yes("Every endpoint"),
          fetch: part("Safaricom PDFs & portal"),
          legacy: part("Varies by package"),
        },
      },
    ],
  },
];

const snappy = { type: "spring", stiffness: 420, damping: 32 } as const;
const smooth = { type: "spring", stiffness: 240, damping: 28 } as const;
const morph = { type: "spring", stiffness: 300, damping: 28 } as const;

const STACK_BELOW = 640;

const LABEL: Record<string, string> = {
  true: "Included",
  partial: "Partial",
  false: "Not included",
};

function StatusIcon({
  support,
  own = false,
  animated = true,
  delay = 0,
  reduced = false,
  size = 22,
}: {
  support: Support;
  own?: boolean;
  animated?: boolean;
  delay?: number;
  reduced?: boolean;
  size?: number;
}) {
  if (support === false) {
    return (
      <Minus
        aria-hidden="true"
        strokeWidth={1.75}
        style={{ width: size - 4, height: size - 4 }}
        className="shrink-0 text-muted-foreground/60"
      />
    );
  }

  if (support === "partial") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 22 22"
        style={{ width: size, height: size }}
        className="shrink-0 text-muted-foreground"
      >
        <circle
          cx="11"
          cy="11"
          r="9.25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path d="M11 1.75a9.25 9.25 0 0 1 0 18.5z" fill="currentColor" />
      </svg>
    );
  }

  const pathProps = {
    d: "M6.6 11.3l3 3 5.9-6.4",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 22"
      style={{ width: size, height: size }}
      className={cn("shrink-0", own ? "text-primary" : "text-muted-foreground")}
    >
      <circle
        cx="11"
        cy="11"
        r="10"
        strokeWidth="1.25"
        className={
          own ? "fill-primary/10 stroke-primary" : "fill-muted stroke-border"
        }
      />
      {animated ? (
        <motion.path
          {...pathProps}
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
        />
      ) : (
        <path {...pathProps} />
      )}
    </svg>
  );
}

export function ComparisonSection() {
  const reduced = Boolean(useReducedMotion());
  const uid = useId();
  const tableRef = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const [differencesOnly, setDifferencesOnly] = useState(false);

  const own = COLUMNS.find((column) => column.highlight) ?? COLUMNS[0]!;
  const others = COLUMNS.filter((column) => column !== own);
  const [compareWith, setCompareWith] = useState(others[0]!.id);

  useEffect(() => {
    const node = tableRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setNarrow(entry.contentRect.width < STACK_BELOW);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const visible = narrow
    ? COLUMNS.filter((column) => column === own || column.id === compareWith)
    : COLUMNS;

  const differs = (values: Record<string, Cell>) =>
    new Set(visible.map((column) => `${(values[column.id] ?? no()).v}`)).size >
    1;

  const shown = SECTIONS.map((section) => ({
    ...section,
    rows: differencesOnly
      ? section.rows.filter((row) => differs(row.values))
      : section.rows,
  }));
  const hasRows = shown.some((section) => section.rows.length > 0);

  // First column gets more room than the data columns, so feature text never crowds the cells.
  const gridStyle = {
    gridTemplateColumns: `minmax(0, ${narrow ? 1.15 : 1.6}fr) repeat(${visible.length}, minmax(0, 1fr))`,
  };

  const colKey = (column: Column) =>
    column === own ? "own" : narrow ? "other" : column.id;

  const rowMotion = {
    initial: { height: 0, opacity: 0 },
    animate: { height: "auto", opacity: 1 },
    exit: { height: 0, opacity: 0 },
    transition: reduced ? { duration: 0 } : smooth,
  };

  return (
    <section
      aria-labelledby={`${uid}-title`}
      className="bg-background py-16 text-foreground sm:py-24"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id={`${uid}-title`}
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Built in, not bolted on
            </h2>
            <p className="mt-2 max-w-xl text-xs text-muted-foreground sm:text-sm">
              How{" "}
              <code className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-foreground">
                @lumierelabs/daraja
              </code>{" "}
              compares with raw HTTP fetch implementations and legacy Node-only
              SDK packages.
            </p>
          </div>

          <label className="inline-flex w-fit cursor-pointer items-center gap-3 text-xs font-medium text-foreground">
            <span>Only differences</span>
            <input
              type="checkbox"
              role="switch"
              className="peer sr-only"
              checked={differencesOnly}
              onChange={(event) => setDifferencesOnly(event.target.checked)}
            />
            <span
              aria-hidden="true"
              className="relative h-5 w-9 rounded-full border border-border bg-muted transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background after:absolute after:left-0.5 after:top-0.5 after:size-3.5 after:rounded-full after:bg-background after:shadow-sm after:transition-transform peer-checked:after:translate-x-4"
            />
          </label>
        </div>

        {narrow && others.length > 1 && (
          <div
            role="group"
            aria-label={`Compare ${own.name} with`}
            className="mt-6 inline-flex max-w-full rounded-full border border-border bg-muted/60 p-1"
          >
            <LayoutGroup id={`${uid}-picker`}>
              {others.map((column) => (
                <Button
                  key={column.id}
                  variant="ghost"
                  size="sm"
                  type="button"
                  aria-pressed={column.id === compareWith}
                  onClick={() => setCompareWith(column.id)}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    column.id === compareWith
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {column.id === compareWith && (
                    <motion.span
                      layoutId="compare-pick"
                      className="absolute inset-0 rounded-full bg-background shadow-sm"
                      transition={reduced ? { duration: 0 } : morph}
                    />
                  )}
                  <span className="relative z-10">{column.name}</span>
                </Button>
              ))}
            </LayoutGroup>
          </div>
        )}

        <Card
          ref={tableRef}
          className="mt-8 overflow-hidden rounded-xl border border-border bg-card py-0 shadow-xl ring-0"
        >
          <div
            tabIndex={0}
            role="region"
            aria-label="Feature comparison"
            className="max-h-[min(760px,82vh)] overflow-y-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            <div role="table" aria-labelledby={`${uid}-title`}>
              <div role="rowgroup" className="sticky top-0 z-20 bg-card">
                <div
                  role="row"
                  style={gridStyle}
                  className="grid border-b border-border"
                >
                  <div
                    role="columnheader"
                    className="min-w-0 p-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:p-5"
                  >
                    Capability
                  </div>
                  {visible.map((column) => {
                    const isOwn = column === own;
                    return (
                      <div
                        key={colKey(column)}
                        role="columnheader"
                        className={cn(
                          "relative min-w-0 overflow-hidden p-3 sm:p-5",
                          isOwn && "border-x border-border bg-primary/[0.06]",
                        )}
                      >
                        {isOwn && (
                          <div className="absolute inset-x-0 top-0 h-0.5 bg-primary" />
                        )}
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={column.id}
                            className="block min-w-0"
                            initial={
                              reduced ? { opacity: 0 } : { opacity: 0, y: 8 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              reduced ? { opacity: 0 } : { opacity: 0, y: -8 }
                            }
                            transition={smooth}
                          >
                            <span
                              className={cn(
                                "block break-words text-[11px] leading-tight sm:text-sm",
                                isOwn
                                  ? "font-mono font-bold tracking-tight text-foreground [overflow-wrap:anywhere]"
                                  : "font-medium text-foreground/80",
                              )}
                            >
                              {column.name}
                            </span>
                            <span className="mt-1 block break-words text-[10px] leading-snug text-muted-foreground sm:text-[11px]">
                              {column.caption}
                            </span>
                          </motion.span>
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {shown.map((section) => (
                <div role="rowgroup" key={section.id}>
                  <AnimatePresence initial={false}>
                    {section.rows.length > 0 && (
                      <motion.div
                        key="title"
                        role="row"
                        style={gridStyle}
                        className="grid overflow-hidden border-b border-border bg-muted/40"
                        {...rowMotion}
                      >
                        <div
                          role="rowheader"
                          className="min-w-0 break-words px-3 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:px-5"
                        >
                          {section.title}
                        </div>
                        {visible.map((column) => (
                          <div
                            key={column.id}
                            role="cell"
                            className={cn(
                              "min-w-0",
                              column === own &&
                                "border-x border-border bg-primary/[0.08]",
                            )}
                          />
                        ))}
                      </motion.div>
                    )}

                    {section.rows.map((row, index) => (
                      <motion.div
                        key={row.id}
                        role="row"
                        style={gridStyle}
                        className="grid overflow-hidden border-b border-border transition-colors last:border-b-0 hover:bg-muted/40"
                        {...rowMotion}
                      >
                        <div
                          role="rowheader"
                          className="flex min-w-0 flex-col justify-center gap-0.5 px-3 py-3 sm:px-5"
                        >
                          <span className="break-words text-xs font-medium leading-snug text-foreground sm:text-sm">
                            {row.feature}
                          </span>
                          {row.hint && (
                            <span className="break-words text-[11px] leading-4 text-muted-foreground">
                              {row.hint}
                            </span>
                          )}
                        </div>

                        {visible.map((column) => {
                          const isOwn = column === own;
                          const cell = row.values[column.id] ?? no();
                          return (
                            <div
                              key={colKey(column)}
                              role="cell"
                              className={cn(
                                "relative flex min-w-0 items-center overflow-hidden px-3 py-3 sm:px-5",
                                isOwn &&
                                  "border-x border-border bg-primary/[0.05]",
                              )}
                            >
                              <AnimatePresence mode="popLayout" initial={false}>
                                <motion.span
                                  key={column.id}
                                  className="flex min-w-0 flex-col items-start gap-1.5 sm:flex-row sm:gap-2"
                                  initial={
                                    reduced
                                      ? { opacity: 0 }
                                      : { opacity: 0, scale: 0.85 }
                                  }
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={
                                    reduced
                                      ? { opacity: 0 }
                                      : { opacity: 0, scale: 0.85 }
                                  }
                                  transition={snappy}
                                >
                                  <StatusIcon
                                    support={cell.v}
                                    own={isOwn}
                                    reduced={reduced}
                                    delay={
                                      isOwn
                                        ? 0.06 + Math.min(index, 8) * 0.04
                                        : 0
                                    }
                                  />
                                  <span className="sr-only">
                                    {LABEL[String(cell.v)]}
                                  </span>
                                  {cell.note && (
                                    <span
                                      className={cn(
                                        "min-w-0 break-words text-[11px] leading-snug sm:text-xs sm:leading-[22px]",
                                        isOwn
                                          ? "font-semibold text-foreground"
                                          : "text-muted-foreground",
                                      )}
                                    >
                                      {cell.note}
                                    </span>
                                  )}
                                </motion.span>
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ))}

              {!hasRows && (
                <p className="p-8 text-center text-sm text-muted-foreground">
                  No differences between these two columns.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <StatusIcon support={true} own animated={false} size={16} />
                Included
              </span>
              <span className="flex items-center gap-1.5">
                <StatusIcon support="partial" size={16} />
                Partial / custom
              </span>
              <span className="flex items-center gap-1.5">
                <StatusIcon support={false} size={16} />
                Not supported
              </span>
            </div>

            <Button
              nativeButton={false}
              render={<Link href="/docs/getting-started/installation" />}
              className="group h-10 w-fit rounded-full px-5 font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Get started
              <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-0.5" />
            </Button>
          </div>
        </Card>

        <p className="mt-4 text-[11px] text-muted-foreground">
          Assessment based on package specifications and public developer
          documentation, April 2026.
        </p>
        <p className="sr-only" aria-live="polite">
          {differencesOnly
            ? "Showing only rows that differ"
            : "Showing all rows"}
        </p>
      </div>
    </section>
  );
}

export default ComparisonSection;
