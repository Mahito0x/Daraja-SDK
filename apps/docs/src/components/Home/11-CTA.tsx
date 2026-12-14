import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CopyButton } from "../Copy";
import { GitHub, NPM } from "../Icons";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import GridPattern from "../ui/grid-pattern";

const INSTALL = "npm install @lumierelabs/daraja";

function CTA() {
  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
        {/* Grid fading out from the top */}
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,white,transparent)]">
          <GridPattern
            className="absolute inset-0 size-full stroke-foreground/20"
            height={40}
            width={40}
            x={20}
          />
        </div>

        {/* Brand glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-[720px] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-56 w-80 rounded-full bg-primary/10 blur-[100px]"
        />

        <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-14 text-center sm:px-8 sm:py-20">
          <Badge
            variant="outline"
            className="h-auto gap-2 rounded-full border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            Ready when you are
          </Badge>

          <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-card-foreground sm:text-5xl">
            Start integrating <span className="text-primary">M-Pesa</span> today
          </h2>

          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            Go from zero to your first STK payment in minutes, not days. Free,
            open source and fully typed.
          </p>

          {/* Actions */}
          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button
              nativeButton={false}
              render={<Link href="/docs" />}
              className="group h-12 rounded-full px-7 font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              Get started
              <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-1" />
            </Button>

            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/docs/daraja" />}
              className="h-12 rounded-full border-border bg-background/70 px-6 font-medium text-foreground backdrop-blur hover:bg-accent hover:text-accent-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <Image
                src="/safaricom.svg"
                alt=""
                width={16}
                height={16}
                className="size-4 object-contain"
              />
              API Reference
            </Button>

            <Button
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href="https://github.com/Mahito0X/Daraja-SDK"
                  target="_blank"
                  rel="noreferrer"
                />
              }
              className="h-12 rounded-full border-border bg-background/70 px-6 font-medium text-foreground backdrop-blur hover:bg-accent hover:text-accent-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <GitHub className="size-4 fill-current" />
              GitHub
            </Button>
          </div>

          {/* Install command */}
          <div className="mt-8 flex w-full max-w-md items-center gap-2.5 rounded-2xl border border-border bg-muted/50 py-1.5 pl-4 pr-1.5 text-left backdrop-blur">
            <NPM className="size-4 shrink-0 text-muted-foreground" />
            <code
              tabIndex={0}
              className="min-w-0 flex-1 select-all overflow-x-auto whitespace-nowrap font-mono text-[13px] text-foreground [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
            >
              {INSTALL}
            </code>
            <CopyButton
              content={INSTALL}
              variant="ghost"
              aria-label="Copy install command"
            />
          </div>

          {/* Trust row */}
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            {["MIT licensed", "0 dependencies", "Runs on the edge"].map(
              (item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CTA;
