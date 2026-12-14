import { getTopContributors } from "@/lib/github";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AuraContainer from "../AuraContainer";
import { GitHub } from "../Icons";
import { Card } from "../ui/card";

async function Contributors() {
  const contributors = await getTopContributors(100, "Mahito0x", "Daraja-SDK");

  if (!contributors || contributors.length === 0) {
    return null;
  }

  const [featured, ...others] = contributors;

  const totalContributions = contributors.reduce(
    (sum, contributor) => sum + contributor.contributions,
    0,
  );

  const placeholderCount = Math.max(0, 16 - others.length);
  const visibleContributors = others.slice(0, 48);

  return (
    <section className="border-t border-border">
      <div className="w-full px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <GitHub className="size-3.5" />
              <span>Open source contributors</span>
            </div>

            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
              Built in public.
              <br />
              <span className="text-muted-foreground">
                Improved by everyone.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground sm:text-[15px]">
              Every contribution helps make Daraja SDK more reliable, resilient,
              and developer-friendly.
            </p>
          </div>

          <Link
            href="https://github.com/Mahito0x/Daraja-SDK/graphs/contributors"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            <span>View contribution graph</span>
            <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <AuraContainer className="mt-16 rounded-2xl" glowRadius={450}>
          <Card className="overflow-hidden rounded-2xl border-0 bg-card shadow-none">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative border-b border-border p-7 sm:p-10 lg:border-b-0 lg:border-r">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Lead contributor
                      </span>

                      <span className="font-mono text-[11px] text-muted-foreground">
                        01
                      </span>
                    </div>

                    <div className="mt-10 flex items-center gap-5">
                      <Image
                        src={featured.avatar_url}
                        alt={featured.login}
                        width={88}
                        height={88}
                        className="size-[72px] rounded-2xl border border-border object-cover shadow-xs sm:size-[88px]"
                      />

                      <div className="min-w-0">
                        <h3 className="truncate text-xl font-semibold tracking-tight text-foreground">
                          {featured.login}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                          Core contributor
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12">
                    <div className="flex items-end justify-between gap-6">
                      <div>
                        <div className="font-mono text-4xl font-medium tracking-[-0.04em] text-foreground">
                          {featured.contributions.toLocaleString()}
                        </div>

                        <div className="mt-1 text-xs text-muted-foreground">
                          {featured.contributions === 1
                            ? "contribution"
                            : "contributions"}
                        </div>
                      </div>

                      <Link
                        href={featured.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/cta inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                      >
                        GitHub
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
                      </Link>
                    </div>

                    <div className="mt-7 h-px bg-border" />

                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        Repository contributors
                      </span>

                      <span className="font-mono text-foreground">
                        {contributors.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-7 sm:p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      The community
                    </span>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {contributors.length === 1
                        ? "One developer behind the project. Spot open for contributors."
                        : `${contributors.length} developers contributing to the project.`}
                    </p>
                  </div>

                  <span className="font-mono text-[11px] text-muted-foreground">
                    {totalContributions.toLocaleString()} total
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-6 gap-2.5 sm:grid-cols-8">
                  {visibleContributors.map((contributor) => (
                    <Link
                      key={contributor.id}
                      href={contributor.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${contributor.login} · ${
                        contributor.contributions
                      } ${
                        contributor.contributions === 1
                          ? "contribution"
                          : "contributions"
                      }`}
                      className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xs"
                    >
                      <Image
                        src={contributor.avatar_url}
                        alt={contributor.login}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>
                  ))}

                  {Array.from({ length: placeholderCount }).map((_, i) => (
                    <div
                      key={`skeleton-${i}`}
                      className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted/30"
                    >
                      <div className="size-2 animate-pulse rounded-full bg-border" />
                    </div>
                  ))}
                </div>

                {others.length > visibleContributors.length ? (
                  <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                    <span className="text-xs text-muted-foreground">
                      Showing top {visibleContributors.length} contributors
                    </span>

                    <Link
                      href="https://github.com/Mahito0x/Daraja-SDK/graphs/contributors"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-xs font-medium text-foreground"
                    >
                      +{others.length - visibleContributors.length} more
                      <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="mt-7 flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
                    <span>Open community slots</span>
                    <Link
                      href="https://github.com/Mahito0x/Daraja-SDK"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground hover:underline"
                    >
                      Be the next contributor →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </AuraContainer>
      </div>
    </section>
  );
}

export default Contributors;
