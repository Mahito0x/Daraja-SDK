import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowUpRight, MessageCircleQuestion } from "lucide-react";
import { Button } from "../ui/button";

const QUESTIONS = [
  {
    id: "item-1",
    title:
      "Is this SDK compatible with Edge runtimes (Vercel, Cloudflare Workers, Deno)?",
    content:
      "Yes. The SDK is built strictly using native Fetch API and AbortController with zero Node.js standard library dependencies, making it fully compatible with Vercel Edge, Cloudflare Workers, Deno, and Bun.",
  },
  {
    id: "item-2",
    title: "How does the SDK handle token expiration and automatic refresh?",
    content:
      "The SDK caches the OAuth 2.0 token in memory and proactively triggers a background refresh 60 seconds before expiration to eliminate request drops.",
  },
  {
    id: "item-3",
    title: "How does the SDK handle EAT (UTC+3) timestamp normalization?",
    content:
      "Daraja requires strict East Africa Time (UTC+3) timestamps for STK Push and security credential generation. The SDK normalizes dates to UTC+3 automatically regardless of your server's local timezone.",
  },
  {
    id: "item-4",
    title:
      "Why am I not receiving callbacks on my ResultURL or ConfirmationURL?",
    content:
      "Make sure your callback endpoint is publicly reachable over HTTPS with a valid domain or public IP. Localhost URLs, self-signed SSL certificates, or endpoints blocked by strict firewalls cause callback delivery to fail silently.",
  },
  {
    id: "item-5",
    title:
      "Why am I getting an 'initiator information is invalid' error on B2C or B2B?",
    content:
      "This indicates invalid API user credentials. Verify InitiatorName, ensure the API user password was activated on the M-PESA Organization Portal, and confirm encryption uses Safaricom's public certificate.",
  },
  {
    id: "item-6",
    title:
      "Why do I get an 'insufficient balance' error when sending B2C payouts?",
    content:
      "B2C debits your Utility account specifically, not your MMF or Working account. Transfer funds into the Utility account via the M-PESA portal or B2B API prior to disbursing payouts.",
  },
  {
    id: "item-7",
    title: "Can I use a Buy Goods Till Number for STK Push / M-PESA Express?",
    content:
      "Yes. Set BusinessShortCode to your store/head-office code, and set PartyB to the individual Till Number.",
  },
  {
    id: "item-8",
    title: "How often should I register C2B validation and confirmation URLs?",
    content:
      "In sandbox, re-register prior to test runs. In production, registration only needs to be executed once unless callback endpoints change.",
  },
];

function TechnicalFAQ() {
  return (
    <section className="relative overflow-x-clip py-16 sm:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sticky intro */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <span className="size-1.5 rounded-full bg-primary" />
              FAQ
            </span>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Technical <span className="text-primary">questions</span>
            </h2>
            <p className="mt-4 text-pretty text-sm leading-6 text-muted-foreground sm:text-base">
              Common issues encountered during M-Pesa integrations, and how to
              resolve them.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-border bg-card/40 p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-primary">
                <MessageCircleQuestion className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-foreground">
                  Still stuck?
                </p>
                <Button
                  variant="link"
                  size="sm"
                  nativeButton={false}
                  className="group mt-1 h-auto gap-1 p-0 text-xs font-medium"
                  render={
                    <a
                      href="https://github.com/Mahito0X/Daraja-SDK/issues"
                      target="_blank"
                      rel="noreferrer"
                    />
                  }
                >
                  Open an issue on GitHub
                  <ArrowUpRight className="size-3.5 transition-transform group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="lg:col-span-8">
            <Accordion className="flex w-full flex-col gap-3">
              {QUESTIONS.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="rounded-2xl border border-border bg-card/60 px-4 transition-colors last:border-b hover:border-primary/30 hover:bg-card sm:px-5"
                >
                  <AccordionTrigger className="py-4 text-left text-sm font-semibold text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-ring sm:text-[15px]">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-pretty text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechnicalFAQ;
