import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { FlipWords } from "../FlipWords";
import { GlyphBackground } from "../GlyphBackground";
import { InstallCommand } from "../InstallCommand";

const DARAJA_ENDPOINTS = [
  "STK Push",
  "C2B",
  "B2C",
  "B2B",
  "Reversals",
  "Dynamic QR",
];

/** Staggered entrance. Pure CSS, so Hero stays a server component. */
const rise = (delay: number): CSSProperties => ({
  animationDelay: `${delay}ms`,
  animationFillMode: "both",
});
const RISE =
  "animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none";

function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/60">
      {/* Glyph field, fades out toward the edges */}
      <GlyphBackground
        aria-hidden="true"
        glowColor="var(--muted-foreground)"
        shapeColor="var(--muted-foreground)"
        fontSize={11}
        className="absolute inset-0 z-0 text-foreground [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,black_30%,transparent_100%)]"
      />

      {/* Spotlight behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[460px] w-[900px] max-w-full -translate-x-1/2 rounded-full bg-foreground/5 blur-[120px] dark:bg-foreground/10"
      />

      {/* Blend into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-background to-transparent"
      />

      {/* pointer-events-none lets hover and clicks reach the glyphs underneath */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-20 pt-20 text-center sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
        {/* Badge */}
        <Badge
          variant="outline"
          className={`${RISE} pointer-events-auto h-auto gap-2 rounded-full border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur`}
          style={rise(0)}
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>
          Open source · MIT licensed
        </Badge>

        {/* Headline */}
        <h1
          className={`${RISE} mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl`}
          style={rise(100)}
        >
          Ship M-Pesa{" "}
          <FlipWords
            words={DARAJA_ENDPOINTS}
            className="font-extrabold text-primary"
          />
          <br />
          <span className="bg-gradient-to-b from-foreground to-foreground/55 bg-clip-text text-transparent">
            in Lines, Not Hours
          </span>
        </h1>

        <p
          className={`${RISE} mx-auto mt-5 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-lg`}
          style={rise(200)}
        >
          A lightweight TypeScript client for Safaricom&apos;s Daraja API that
          runs anywhere{" "}
          <code className="rounded border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
            fetch
          </code>{" "}
          does. Automatic OAuth refresh, EAT timestamp math, and typed payloads,
          so you write payments logic, not boilerplate.
        </p>

        {/* Install + CTAs */}
        <div
          className={`${RISE} pointer-events-auto mt-9 flex w-full max-w-md flex-col items-center gap-3`}
          style={rise(300)}
        >
          <div className="w-full">
            <InstallCommand packageName="@lumierelabs/daraja" />
          </div>

          <div className="grid w-full grid-cols-2 gap-2.5">
            <Button
              nativeButton={false}
              render={<Link href="/docs/sdk" />}
              className="group h-11 w-full rounded-xl px-4 font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>SDK Docs</span>
              <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-0.5" />
            </Button>

            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/docs/daraja" />}
              className="group h-11 w-full rounded-xl border-border bg-background/70 px-4 font-semibold text-foreground backdrop-blur hover:bg-accent hover:text-accent-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>API Reference</span>
              <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
