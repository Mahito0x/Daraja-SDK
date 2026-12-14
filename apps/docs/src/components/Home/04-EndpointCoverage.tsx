import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  KeyRound,
  QrCode,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  UserCheck,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import GridPattern from "../ui/grid-pattern";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

type EndpointStatus = "working" | "upstream-issue";

interface Endpoint {
  title: string;
  description: string;
  status: EndpointStatus;
  icon: LucideIcon;
}

const ENDPOINTS: Endpoint[] = [
  {
    title: "Authentication",
    description:
      "OAuth 2.0 tokens cached in memory and refreshed automatically before expiration.",
    status: "working",
    icon: KeyRound,
  },
  {
    title: "M-Pesa Express (STK Push)",
    description:
      "Send prompt requests to customer phones and query status via CheckoutRequestID.",
    status: "working",
    icon: Smartphone,
  },
  {
    title: "C2B Payments",
    description:
      "Register callback URLs and simulate customer PayBill or Till transactions.",
    status: "upstream-issue",
    icon: Building2,
  },
  {
    title: "B2C Account Top Up",
    description:
      "Disburse payments from Working/MMF accounts to customer phones or utility shortcodes.",
    status: "working",
    icon: Building2,
  },
  {
    title: "B2B Hakikisha",
    description:
      "Verify recipient business names and account shortcodes prior to fund transfers.",
    status: "working",
    icon: ShieldCheck,
  },
  {
    title: "Dynamic QR",
    description:
      "Generate scannable M-Pesa QR codes for merchant store checkouts.",
    status: "working",
    icon: QrCode,
  },
  {
    title: "Mobile Data Bundles",
    description:
      "Purchase and query status for Safaricom internet bundle offerings.",
    status: "upstream-issue",
    icon: Wifi,
  },
  {
    title: "SIM Swap & IMSI",
    description:
      "Fraud check tools: evaluate last SIM swap timestamp and network age.",
    status: "working",
    icon: ShieldCheck,
  },
  {
    title: "Mobile Number Validation",
    description:
      "Confirm whether a phone number is an active, reachable Safaricom subscriber.",
    status: "working",
    icon: UserCheck,
  },
];

function StatusPill({ status }: { status: EndpointStatus }) {
  const working = status === "working";
  const Icon = working ? CheckCircle2 : TriangleAlert;
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-auto gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
        working
          ? "border-primary/25 bg-primary/10 text-primary"
          : "border-destructive/30 bg-destructive/10 text-destructive",
      )}
    >
      <Icon className="size-3" />
      {working ? "Tested" : "Upstream issue"}
    </Badge>
  );
}

function EndpointCoverage() {
  return (
    <section className="relative overflow-x-clip py-16 sm:py-24">
      {/* Soft glow, no hard edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[820px] max-w-full -translate-x-1/2 rounded-full bg-primary/10 blur-[120px] dark:bg-primary/15"
      />

      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <span className="size-1.5 rounded-full bg-primary" />
              API Coverage
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Every endpoint we&apos;ve{" "}
              <span className="text-primary">actually tested.</span>
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-sm leading-6 text-muted-foreground sm:text-base">
              Tested end to end against Safaricom&apos;s sandbox. When something
              fails because Daraja&apos;s own upstream server is down, it&apos;s
              transparently status-flagged.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ENDPOINTS.map((endpoint, index) => {
            const Icon = endpoint.icon;
            const isWorking = endpoint.status === "working";

            return (
              <Card
                key={endpoint.title}
                className={cn(
                  "group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-2xl border bg-card/60 p-5 shadow-none ring-0 transition-all duration-300 hover:-translate-y-0.5 hover:bg-card hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6",
                  isWorking
                    ? "border-border hover:border-primary/40 hover:shadow-primary/5"
                    : "border-destructive/30 hover:border-destructive/50 hover:shadow-destructive/5",
                )}
              >
                {/* Corner grid, fades out */}
                <div className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 [mask-image:radial-gradient(farthest-side_at_top_right,white,transparent)] group-hover:opacity-80">
                  <GridPattern
                    className="absolute inset-0 size-full stroke-foreground/20"
                    height={32}
                    width={32}
                    x={10}
                    y={10}
                  />
                </div>

                {/* Hover glow */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-10 -top-10 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100",
                    isWorking ? "bg-primary/15" : "bg-destructive/15",
                  )}
                />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300",
                      isWorking
                        ? "border-primary/20 bg-primary/10 text-primary group-hover:border-primary/40"
                        : "border-destructive/30 bg-destructive/10 text-destructive",
                    )}
                  >
                    <Icon className="size-5" strokeWidth={1.7} />
                  </div>

                  <StatusPill status={endpoint.status} />
                </div>

                <div className="relative z-10 mt-8">
                  <span className="font-mono text-[10px] text-muted-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-base font-semibold tracking-tight text-foreground">
                    {endpoint.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-pretty text-xs leading-5 text-muted-foreground sm:text-[13px]">
                    {endpoint.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                    isWorking ? "via-primary" : "via-destructive",
                  )}
                />
              </Card>
            );
          })}
        </div>

        {/* Roadmap */}
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-dashed border-border bg-card/40 px-5 py-5 sm:px-6">
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                </span>
                <h3 className="text-sm font-semibold text-foreground">
                  Missing an endpoint?
                </h3>
              </div>
              <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted-foreground sm:text-[13px]">
                Reversals, generic B2C, generic B2B, and Account Balance
                wrappers are being finalized for the next minor release.
              </p>
            </div>

            <Button
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href="https://github.com/Mahito0x/Daraja-SDK"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className="group/link h-10 w-fit shrink-0 gap-1.5 rounded-full border-border bg-background/70 px-4 text-xs font-semibold text-foreground backdrop-blur hover:bg-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Track roadmap
              <ArrowUpRight className="size-3.5 text-primary transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EndpointCoverage;
