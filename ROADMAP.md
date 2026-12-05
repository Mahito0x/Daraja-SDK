# Roadmap

This tracks what `@lumierelabs/daraja` actually wraps today versus what
Safaricom's Daraja platform exposes but the SDK doesn't yet, plus a few
tooling ideas under consideration.

> This roadmap reflects the current status of the codebase and the
> [Daraja API reference](https://daraja.lumierelabs.xyz/docs/daraja). Priorities
> may shift—feel free to open an issue to propose changes or claim an item.

## Legend

| Status | Meaning                                    |
| ------ | ------------------------------------------ |
| ✅     | Shipped, typed, and tested against sandbox |
| 🔜     | Next up                                    |
| 📋     | Planned, not started                       |
| 🧊     | Blocked or deprioritized (see notes)       |
| ❌     | Not planned                                |

## Endpoint coverage

This inventory compares the SDK's actual HTTP method and path with the 47
operations in [`apps/docs/public/openapi/daraja-api.yaml`](./apps/docs/public/openapi/daraja-api.yaml).
An endpoint is counted as covered only when both the method and path match.
The IMSI paths below were taken from the path suffixes sent by Safaricom's
official simulator. A matching path does not prove a direct API call works;
the official [IMSI documentation](https://developer.safaricom.co.ke/APIs/IMSI)
still shows an unresolved `{imsi_path_suffix}`.

| Coverage result    | Count | Meaning                                                      |
| ------------------ | ----- | ------------------------------------------------------------ |
| ✅ Covered         | 15    | SDK method and path match the supplied spec                  |
| 📋 Not implemented | 32    | No SDK method currently calls the operation's specified path |

### Covered in the SDK

| API area               | OpenAPI operation                                  | SDK entry point                                 |
| ---------------------- | -------------------------------------------------- | ----------------------------------------------- |
| Authentication         | `GET /oauth/v1/generate`                           | `getAccessToken()` (also fetched automatically) |
| M-PESA Express         | `POST /mpesa/stkpush/v1/processrequest`            | `mpesaExpress.push()` / `stkPush()`             |
| M-PESA Express         | `POST /mpesa/stkpushquery/v1/query`                | `mpesaExpress.query()` / `stkPushQuery()`       |
| C2B                    | `POST /mpesa/c2b/v2/registerurl`                   | `c2b.registerUrl()`                             |
| C2B                    | `POST /mpesa/c2b/v1/simulate`                      | `c2b.simulate()` (sandbox only)                 |
| B2B                    | `POST /mpesa/b2b/v1/paymentrequest`                | `b2cTopUp.topUp()` (B2C account top-up command) |
| B2B                    | `POST /sfcverify/v1/query/info`                    | `b2bHakikisha.query()`                          |
| QR & Merchant Services | `POST /mpesa/qrcode/v1/generate`                   | `dynamicQR.generate()`                          |
| Additional Products    | `POST /imsi/v2/checkATI`                           | `swap.check()`                                  |
| Additional Products    | `POST /imsi/v1/checkATI`                           | `imsi.checkV1()`                                |
| Additional Products    | `POST /imsi-lookup/v1/checkATI`                    | `imsi.checkV2()`                                |
| Additional Products    | `POST /v1/KYC-validation/validateID`               | `mobileNumberValidation.validate()`             |
| Additional Products    | `GET /v1/dynamic-offers/fetch`                     | `dynamicOffers.fetchOffers()`                   |
| Additional Products    | `POST /v1/dynamic-offers/facebook-bundle/purchase` | `dynamicOffers.purchase()`                      |
| Additional Products    | `GET /v2/bundles/get/status`                       | `dynamicOffers.checkStatus()`                   |

### IMSI route verification

The official simulator's captured `pathSuffix` values are
`imsi/v1/checkATI` for V1 and `imsi-lookup/v1/checkATI` for V2. The SDK and
bundled OpenAPI now use those exact paths. This confirms what the simulator
sends, but not direct sandbox or production availability; the static Safaricom
page still leaves its path suffix unresolved.

### Not implemented from the supplied spec

These are the 32 spec operations without a matching SDK request. 🔜 marks
previously prioritized work; 📋 is planned with priority still to be decided;
🧊 is deprioritized or commercially constrained.

#### Customer to Business (C2B)

| Operation                                                             | Status | Notes                                      |
| --------------------------------------------------------------------- | ------ | ------------------------------------------ |
| `POST /c2b_hakikisha/v1/notify` — C2B Hakikisha account validation    | 📋     |                                            |
| `POST /pulltransactions/v1/register` — Register for Pull Transactions | 📋     |                                            |
| `POST /pulltransactions/v1/query` — Retrieve missed C2B transactions  | 📋     | Spec limits the query to the last 48 hours |

#### Business to Customer (B2C)

| Operation                                                                   | Status | Notes                                                                     |
| --------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------- |
| `POST /mpesa/b2c/v3/paymentrequest` — B2C bulk disbursement                 | 🔜     | Includes `BusinessPayment`, `SalaryPayment`, and `PromotionPayment` flows |
| `POST /mpesa/b2c/hakikisha/v1/hakikisha` — B2C customer identity validation | 📋     |                                                                           |

#### Business to Business (B2B)

| Operation                                                                 | Status | Notes |
| ------------------------------------------------------------------------- | ------ | ----- |
| `POST /v1/ussdpush/get-msisdn` — B2B Express Checkout (USSD Push to Till) | 📋     |       |

#### Transaction Management

| Operation                                                     | Status | Notes                                                       |
| ------------------------------------------------------------- | ------ | ----------------------------------------------------------- |
| `POST /mpesa/transactionstatus/v1/query` — Transaction Status | 🔜     |                                                             |
| `POST /mpesa/reversal/v1/request` — Transaction Reversal      | 🔜     | Safaricom's documentation limits eligible transaction types |
| `POST /mpesa/accountbalance/v1/query` — Account Balance       | 📋     |                                                             |

#### Additional Products

| Operation                                                                                | Status | Notes                                                            |
| ---------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------- |
| `POST /mpesa/b2b/v1/remittax` — Tax Remittance                                           | 📋     | Requires a KRA-issued PRN                                        |
| `POST /v1/billmanager-invoice/optin` — Bill Manager opt-in                               | 📋     |                                                                  |
| `POST /v1/billmanager-invoice/single-invoicing` — Send one e-invoice                     | 📋     |                                                                  |
| `POST /v1/billmanager-invoice/bulk-invoicing` — Send bulk e-invoices                     | 📋     |                                                                  |
| `POST /v1/billmanager-invoice/reconciliation` — Reconcile a bill payment                 | 📋     |                                                                  |
| `POST /v1/billmanager-invoice/cancel-single-invoice` — Cancel one invoice                | 📋     |                                                                  |
| `POST /v1/billmanager-invoice/cancel-bulk-invoices` — Cancel multiple invoices           | 📋     |                                                                  |
| `POST /v1/billmanager-invoice/change-optin-details` — Update opt-in details              | 📋     |                                                                  |
| `POST /v1/lipa/na/bonga/v2/api/v2/calculator/amount` — Calculate Bonga points conversion | 📋     |                                                                  |
| `POST /v1/lipa/na/bonga/v2/api/v1/merchant-redemptions/initiate` — Redeem Bonga points   | 📋     |                                                                  |
| `POST /registration/lookup/v1/checkATI` — Age on Network                                 | 🧊     | Commercial API                                                   |
| `POST /standingorder/v1/createStandingOrderExternal` — M-Pesa Ratiba standing order      | 🧊     | Commercial API; production access may require a signed agreement |
| `POST /simportal/v1/allsims` — List IoT SIMs                                             | 🧊     | IoT SIM-management APIs                                          |
| `POST /simportal/v1/queryLifeCycleStatus` — Query IoT SIM lifecycle                      | 🧊     |                                                                  |
| `POST /simportal/v1/querycustomerinfo` — Query IoT SIM/customer information              | 🧊     |                                                                  |
| `POST /simportal/v1/simactivation` — Activate an IoT SIM                                 | 🧊     |                                                                  |
| `POST /simportal/v1/getactivationtrends` — Get IoT SIM activation trends                 | 🧊     |                                                                  |
| `POST /simportal/v1/renameasset` — Rename an IoT asset                                   | 🧊     |                                                                  |
| `POST /simportal/v1/suspend_unsuspend_sub` — Suspend or unsuspend an IoT subscriber      | 🧊     |                                                                  |
| `POST /simportal/v1/searchmessages` — Search IoT messages                                | 🧊     |                                                                  |
| `POST /simportal/v1/filtermessages` — Filter IoT messages                                | 🧊     |                                                                  |
| `POST /simportal/v1/deleteMessageThread` — Delete an IoT message thread                  | 🧊     |                                                                  |
| `POST /simportal/v1/getallmessages` — List IoT messages                                  | 🧊     |                                                                  |

#### Outside this coverage count

Generic B2B Pay Bill, Buy Goods, and To Pochi payment operations are not present
in the supplied 47-operation OpenAPI file, so they are not included in this
inventory. They also do not have SDK payment methods today. The existing B2B
Hakikisha client only looks up an organization; it does not transfer money.

### Not planned

| Item                                      | Why                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------------ |
| Non-TypeScript clients (Python, Go, etc.) | Out of scope. This project is exclusively a TypeScript SDK.              |
| A hosted proxy/backend service            | This is a client library, not infrastructure you'd depend on us running. |

## Documentation

| Item                                         | Status | Notes                                                                                 |
| -------------------------------------------- | ------ | ------------------------------------------------------------------------------------- |
| Full Daraja API reference (`content/daraja`) | ✅     | All 27 pages Safaricom documents, defects marked in place                             |
| Per-endpoint sandbox verification            | 🔜     | Ongoing. Only endpoints explicitly verified against the sandbox are marked as tested. |
| SDK guides for each newly shipped endpoint   | 📋     | Tracks the endpoint table above                                                       |

## Under consideration

Ideas under consideration (open an issue to discuss or request):

- A small CLI for generating a `SecurityCredential` from a plaintext
  initiator password and a certificate, without writing throwaway script
  code for it
- A local callback simulator for testing `ResultURL`/`CallBackURL` handlers
  without exposing a real endpoint via a tunneling tool
- Thin framework adapters (Express/Fastify middleware) for common webhook
  patterns, built on top of the existing callback-parsing utilities

## How to help

- Pick anything marked 🔜 or 📋 and open an issue before starting to avoid duplicate effort.
- See [CONTRIBUTING.md](./CONTRIBUTING.md) for local setup, PR guidelines, and rules for editing `content/daraja`.
- If sandbox testing contradicts the reference docs, feel free to open a documentation PR to correct it.
