import { cn } from "@/lib/utils";
import {
  Clock,
  CloudCog,
  FileWarning,
  KeyRound,
  PackageCheck,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { GridPattern } from "../ui/grid-pattern";
import { Card } from "../ui/card";

const FEATURES = [
  {
    title: "OAuth 2.0 Lifecycle",
    icon: KeyRound,
    description:
      "Automates token acquisition, in-memory caching, and proactive background refresh with a 60-second buffer before expiry.",
  },
  {
    title: "EAT Timezone Sync",
    icon: Clock,
    description:
      "Normalizes timestamps to East Africa Time (UTC+3) and handles Base64 password derivation to prevent drift rejections.",
  },
  {
    title: "Webhook Payload Parsing",
    icon: Webhook,
    description:
      "Flattens nested Daraja callback arrays and stringified booleans into strongly typed TypeScript domain models.",
  },
  {
    title: "Pre-Flight Validation",
    icon: ShieldCheck,
    description:
      "Validates request structures, callback URL formats, and phone number prefixes before executing network requests.",
  },
  {
    title: "Edge Runtime Compatible",
    icon: CloudCog,
    description:
      "Built strictly on native Fetch API and AbortController without Node.js standard library dependencies.",
  },
  {
    title: "Zero Dependencies & Dual Build",
    icon: PackageCheck,
    description:
      "Ships with ESM and CJS outputs, zero third-party runtime dependencies, and full TypeScript declarations.",
  },
  {
    title: "Defects Marked, Not Hidden",
    icon: FileWarning,
    wide: true,
    description:
      "Where Safaricom's docs contradict themselves or misspell field names, we call it out. Every endpoint is documented field by field and flagged as sandbox-tested or blocked by an upstream issue, never assumed to work.",
  },
];

function CoreEngine() {
  return (
    <section className="relative overflow-x-clip py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 -z-10 h-[360px] w-[640px] max-w-full rounded-full bg-primary/10 blur-[120px] dark:bg-primary/15"
      />

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl lg:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
            <span className="size-1.5 rounded-full bg-primary" />
            Under the hood
          </span>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            The hard parts,{" "}
            <span className="text-primary">already handled.</span>
          </h2>
          <p className="mt-4 text-pretty text-sm leading-6 text-muted-foreground sm:text-base">
            The tricky parts of Daraja integrations, solved before you write a
            single line of application logic.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card/60 p-5 shadow-none ring-0 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-xl hover:shadow-primary/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6",
                  feature.wide &&
                    "sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10",
                )}
              >
                <div className="pointer-events-none absolute inset-0 size-full opacity-40 transition-opacity duration-300 group-hover:opacity-80 [mask-image:radial-gradient(farthest-side_at_top_left,white,transparent)]">
                  <GridPattern
                    className="absolute inset-0 size-full stroke-foreground/20"
                    height={32}
                    width={32}
                    x={10}
                    y={10}
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-muted/60 text-primary transition-colors duration-300 group-hover:border-primary/30 group-hover:bg-primary/10">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </div>
                </div>

                <div
                  className={cn(
                    "relative z-10 mt-8",
                    feature.wide && "lg:mt-0 lg:max-w-3xl",
                  )}
                >
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-pretty text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                    {feature.description}
                  </p>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CoreEngine;
