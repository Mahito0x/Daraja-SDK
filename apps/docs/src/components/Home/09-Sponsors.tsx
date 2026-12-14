import { getSponsors } from "@/lib/github";
import { ArrowUpRight, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AuraContainer from "../AuraContainer";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

async function Sponsors() {
  const sponsors = await getSponsors(undefined, 20);

  if (!sponsors || sponsors.length === 0) {
    return null;
  }

  const [featured, ...others] = sponsors;
  const featuredName = featured.name || featured.login;

  return (
    <section className="border-t border-border">
      <div className="w-full px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-2.5 text-xs font-medium text-muted-foreground">
              <span className="flex size-5 items-center justify-center rounded-md border border-border bg-muted shadow-2xs">
                <Heart className="size-3 text-primary" />
              </span>

              <span>Supported by</span>

              <span className="font-mono text-[11px] font-semibold text-foreground">
                {sponsors.length}{" "}
                {sponsors.length === 1 ? "sponsor" : "sponsors"}
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-[-0.05em] text-foreground sm:text-5xl">
              Backing open source.
              <br />
              <span className="text-primary">Supporting what comes next.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground sm:text-[15px]">
              Daraja SDK is made possible by developers and companies supporting
              open-source software.
            </p>
          </div>

          <Link
            href="https://github.com/Mahito0x/Daraja-SDK"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-border bg-muted/60 px-4 text-xs font-medium text-foreground shadow-xs transition-colors hover:bg-accent"
          >
            <span>Become a sponsor</span>
            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="relative mt-16 pb-12">
          <div className="relative z-20">
            <AuraContainer className="rounded-2xl" glowRadius={450}>
              <Card className="rounded-2xl border-0 bg-card shadow-none">
                <CardContent className="relative p-0 pb-16">
                  <Link
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative block overflow-hidden ${
                      others.length > 0 ? "border-b border-border" : ""
                    }`}
                  >
                    <div className="relative z-10 flex min-h-[280px] flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[320px] sm:px-10">
                      <div className="mb-8 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                        Featured sponsor
                      </div>

                      <div className="size-24 overflow-hidden rounded-2xl shadow-md transition-transform duration-300 group-hover:-translate-y-1">
                        <Image
                          src={featured.avatarUrl}
                          alt={featuredName}
                          width={96}
                          height={96}
                          className="size-full object-cover"
                        />
                      </div>

                      <div className="mt-7 flex items-center gap-2">
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                          {featuredName}
                        </h3>
                      </div>

                      <p className="mt-1.5 font-mono text-xs text-muted-foreground">
                        @{featured.login}
                      </p>

                      {featured.tier && (
                        <Badge
                          variant="outline"
                          className="mt-4 text-[10px] font-medium"
                        >
                          {featured.tier.name}
                        </Badge>
                      )}
                    </div>
                  </Link>

                  {others.length > 0 && (
                    <div className="relative">
                      <div className="relative z-10">
                        <div className="flex items-center justify-between border-b border-border bg-card/50 px-6 py-4 backdrop-blur-xs sm:px-8">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            More supporters
                          </span>

                          <span className="font-mono text-[10px] font-medium text-foreground">
                            {others.length}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                          {others.map((sponsor) => {
                            const name = sponsor.name || sponsor.login;

                            return (
                              <Link
                                key={sponsor.id}
                                href={sponsor.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={name}
                                className="group relative flex min-h-[150px] items-center justify-center border-b border-r border-border bg-card/80 transition-all hover:bg-muted/50"
                              >
                                <div className="flex flex-col items-center gap-3 px-4">
                                  <div className="size-12 overflow-hidden rounded-xl shadow-xs transition-transform duration-200 group-hover:scale-105">
                                    <Image
                                      src={sponsor.avatarUrl}
                                      alt={name}
                                      width={48}
                                      height={48}
                                      className="size-full object-cover"
                                    />
                                  </div>

                                  <span className="max-w-full truncate text-center text-xs font-medium text-foreground transition-colors">
                                    {name}
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </AuraContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sponsors;
