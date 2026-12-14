import { ArrowRight, FileCode } from "lucide-react";
import Link from "next/link";
import { CodeTabs } from "../CodeTabs";
import { Expressjs, Nextjs, TypeScript } from "../Icons";
import { Button } from "../ui/button";

const CODES = {
  TypeScript: {
    icon: <TypeScript className="size-4" />,
    code: `import { Daraja } from "@lumierelabs/daraja"

const daraja = Daraja({
  consumerKey: process.env.DARAJA_CONSUMER_KEY!,
  consumerSecret: process.env.DARAJA_CONSUMER_SECRET!,
  shortcode: "174379",
  passkey: process.env.MPESA_PASSKEY!,
  callbackUrl: "https://example.com/api/callbacks/stk",
  environment: "sandbox",
})

const push = await daraja.stkPush({
  transactionType: "CustomerPayBillOnline",
  amount: 1,
  partyA: "254708374149",
  phoneNumber: "254708374149",
  accountReference: "INV-1042",
  transactionDesc: "Order #1042",
})

console.log(push.CheckoutRequestID)`,
  },
  "Next.js App Router": {
    icon: <Nextjs className="size-4" />,
    code: `import { Daraja } from "@lumierelabs/daraja"
import { NextResponse } from "next/server"

const daraja = Daraja({
  consumerKey: process.env.DARAJA_CONSUMER_KEY!,
  consumerSecret: process.env.DARAJA_CONSUMER_SECRET!,
  shortcode: process.env.MPESA_SHORTCODE!,
  passkey: process.env.MPESA_PASSKEY!,
  callbackUrl: "https://yourdomain.com/api/mpesa/callback",
})

export async function POST(req: Request) {
  const { phone, amount } = await req.json()

  const response = await daraja.stkPush({
    transactionType: "CustomerPayBillOnline",
    amount,
    partyA: phone,
    phoneNumber: phone,
    accountReference: "Checkout",
    transactionDesc: "Order Payment",
  })

  return NextResponse.json(response)
}`,
  },
  Express: {
    icon: <Expressjs className="size-4" />,
    code: `import express from "express"
import { Daraja } from "@lumierelabs/daraja"

const app = express()
app.use(express.json())

const daraja = Daraja({
  consumerKey: process.env.DARAJA_CONSUMER_KEY!,
  consumerSecret: process.env.DARAJA_CONSUMER_SECRET!,
  shortcode: "174379",
  passkey: process.env.MPESA_PASSKEY!,
  callbackUrl: "https://api.myapp.com/stk-callback",
})

app.post("/checkout", async (req, res) => {
  const result = await daraja.stkPush(req.body)
  res.json(result)
})`,
  },
  "Callback Webhook": {
    icon: <FileCode className="size-4" />,
    code: `import { parseStkCallback } from "@lumierelabs/daraja"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const body = await req.json()

  // Safely parses and flattens Safaricom's raw CallbackMetadata array
  const result = parseStkCallback(body)

  if (result.success) {
    console.log("Payment completed!", result.data.mpesaReceiptNumber)
    // Update order status in DB
  } else {
    console.error("Payment failed:", result.error)
  }

  return NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" })
}`,
  },
};

function UsageExamples() {
  return (
    <section className="border-b border-border">
      <div className="w-full px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
              Integration Examples
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Clean API. Zero Boilerplate.
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Usage patterns across TypeScript, Next.js App Router, Express, and
              Callback Webhooks.
            </p>
          </div>

          <Button
            variant="link"
            size="sm"
            nativeButton={false}
            render={<Link href="/docs/sdk" />}
            className="group h-auto gap-1.5 p-0 text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            <span>See full SDK documentation</span>
            <ArrowRight className="size-3.5 transition-transform group-hover/button:translate-x-0.5" />
          </Button>
        </div>

        <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <CodeTabs lang="typescript" codes={CODES} />
        </div>
      </div>
    </section>
  );
}

export default UsageExamples;
