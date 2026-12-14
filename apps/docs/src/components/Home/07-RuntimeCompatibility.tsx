import {
  Astro,
  Bun,
  CloudflareWorkers,
  Deno,
  Expressjs,
  Fastify,
  Nextjs,
  Nodejs,
  Remix,
  Svelte,
  Vercel,
} from "../Icons";
import { Marquee } from "../ui/marquee";
import { Badge } from "../ui/badge";

const RUNTIMES = [
  { icon: Nodejs, name: "Node.js" },
  { icon: Nextjs, name: "Next.js" },
  { icon: Astro, name: "Astro" },
  { icon: Remix, name: "Remix" },
  { icon: Svelte, name: "SvelteKit" },
  { icon: Expressjs, name: "Express" },
  { icon: Fastify, name: "Fastify" },
  { icon: Vercel, name: "Vercel Edge" },
  { icon: CloudflareWorkers, name: "Cloudflare Workers" },
  { icon: Deno, name: "Deno" },
  { icon: Bun, name: "Bun" },
];

function RuntimeCompatibility() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <p className="mx-auto max-w-2xl text-balance text-center text-sm text-muted-foreground sm:text-base">
          <span className="font-semibold text-foreground">
            One client, every runtime.
          </span>{" "}
          No Node-specific APIs, so the same code runs unchanged from a single
          VPS to the edge.
        </p>

        <div className="mt-8 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <Marquee
            pauseOnHover
            repeat={4}
            className="[--duration:40s] [--gap:1rem] motion-reduce:[&_*]:![animation-play-state:paused]"
          >
            {RUNTIMES.map(({ icon: Icon, name }) => (
              <Badge
                key={name}
                variant="outline"
                className="group h-auto gap-2.5 rounded-full border-border bg-card/70 py-2 pl-3 pr-4 text-sm font-medium text-muted-foreground shadow-xs backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Icon className="size-5 shrink-0 text-foreground" />
                <span className="whitespace-nowrap">{name}</span>
              </Badge>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

export default RuntimeCompatibility;
