import { cn } from "@/lib/utils";
import {
  BoxesIcon,
  Code2Icon,
  GlobeIcon,
  KeyRoundIcon,
  PackageXIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { Card } from "../ui/card";

interface Metric {
  value: string;
  label: string;
  description: string;
  icon: ReactNode;
}

const METRICS: Metric[] = [
  {
    value: "0",
    label: "Runtime dependencies",
    description: "Not even a fetch polyfill.",
    icon: <PackageXIcon />,
  },
  {
    value: "100%",
    label: "TypeScript",
    description: "Every request and response, typed.",
    icon: <Code2Icon />,
  },
  {
    value: "Edge",
    label: "Runtime ready",
    description: "No Node-only APIs, runs anywhere.",
    icon: <GlobeIcon />,
  },
  {
    value: "OAuth 2.0",
    label: "Authentication",
    description: "Cached and refreshed for you.",
    icon: <KeyRoundIcon />,
  },
  {
    value: "ESM + CJS",
    label: "Module support",
    description: "Import or require, either works.",
    icon: <BoxesIcon />,
  },
];

function SpecsBar() {
  const last = METRICS.length - 1;

  return (
    <section className="border-y border-border bg-muted/30">
      <div className="grid w-full grid-cols-2 px-4 sm:px-6 md:grid-cols-5 lg:px-8">
        {METRICS.map((metric, index) => (
          <Card
            key={metric.label}
            className={cn(
              "relative flex flex-col items-center justify-start gap-1 rounded-none border-0 bg-transparent px-3 py-6 text-center shadow-none ring-0",
              // Vertical gradient divider on the right edge (hidden by default)
              "after:absolute after:inset-y-4 after:right-0 after:hidden after:w-px after:bg-gradient-to-b after:from-transparent after:via-foreground/20 after:to-transparent",
              // Mobile (2 cols): divider only on the left column, never on the last item
              index % 2 === 0 && index !== last && "after:block",
              // Desktop (5 cols): divider on every item except the last
              index !== last ? "md:after:block" : "md:after:hidden",
              // Mobile: row separators, and the odd 5th item spans the full width
              index >= 2 && "border-t border-border/60 md:border-t-0",
              index === last && "col-span-2 md:col-span-1",
            )}
          >
            <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-background text-primary shadow-xs [&_svg]:size-5">
              {metric.icon}
            </span>

            <span className="mt-3 font-mono text-lg font-bold leading-none tracking-tight text-foreground sm:text-xl">
              {metric.value}
            </span>

            <span className="text-xs font-medium text-foreground sm:text-sm">
              {metric.label}
            </span>

            <p className="max-w-[16rem] text-pretty text-[11px] leading-snug text-muted-foreground sm:text-xs">
              {metric.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default SpecsBar;
