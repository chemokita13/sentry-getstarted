# Sentry Checkout Observability Lab

A practical Next.js application built to explore Sentry observability across frontend and server-side flows. The project implements realistic checkout failures, distributed tracing, breadcrumbs, Session Replay, user context, tags, custom contexts, and frontend/server error capture.

This is intentionally a learning lab: payment gateway and database operations are simulated so latency, failures, and replay behavior can be reproduced on demand.

## Scenario Gallery

### 1. Distributed trace and slow transaction

The slow checkout scenario creates a complete request trace from the UI interaction to the API route:

- Frontend span: `Checkout Flow (Frontend)`
- Server span: `POST /api/checkout`
- Database-like span: `Validate cart stock`
- External HTTP-like span: `Process payment through external gateway (Stripe)`

The demo adds an artificial 200 ms stock validation and a 2.5 s payment delay, making performance bottlenecks easy to identify in Sentry.

![Distributed checkout trace](slow-checkout-config.png)

### 2. Payment failure with enriched context

The failed checkout captures an exception and attaches useful diagnosis data instead of sending an anonymous error alone:

- User identity and test data
- Filterable tags such as `payment_method` and `plan`
- Structured checkout context such as cart value, currency, and item count
- Explicit error severity
- A simulated gateway timeout

![Payment failure context](failCheckout.png)

### 3. Session Replay and breadcrumbs

The coupon scenario demonstrates frontend debugging with breadcrumbs and Session Replay. Entering `CRASH` produces a controlled `TypeError` after recording UI and validation breadcrumbs.

This makes the sequence observable:

1. Replay the affected session.
2. Review user clicks and navigation.
3. Inspect the coupon breadcrumb.
4. Inspect the warning breadcrumb immediately before the error.
5. Open the exception and understand the state that caused it.

![Session Replay and breadcrumbs](replay.png)

## Implemented Sentry Features

- Browser and server SDK initialization
- Frontend and backend tracing
- Custom spans and operations
- Exception capture in React and API routes
- Global error capture for Next.js
- User, tags, context, and severity configuration
- Breadcrumbs for user actions and validation states
- Session Replay
- Replay-on-error
- Web Vitals collection through the SDK
- Router transition tracing
- User Feedback widget integration
- Source map upload support through `@sentry/nextjs` and `withSentryConfig`

## Technology Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Sentry for Next.js 11
- pnpm

## Project Structure

```text
app/
├── page.tsx                     # Scenario index
├── components/
│   ├── SlowCheckoutBtn.tsx      # Frontend and distributed tracing demo
│   ├── FailCheckoutBtn.tsx      # Enriched exception demo
│   └── CouponBug.tsx            # Breadcrumb and replay demo
├── api/
│   ├── checkout/route.ts        # Simulated successful checkout with spans
│   └── checkout-fail/route.ts   # Simulated payment timeout and context
├── global-error.tsx             # Captures uncaught App Router errors
instrumentation.ts                # Server and edge instrumentation
instrumentation-client.ts         # Browser SDK, Replay, tracing, and feedback
sentry.server.config.ts
sentry.edge.config.ts
```

## Running Locally

Requirements:

- Node.js 20 or newer
- pnpm

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open `http://localhost:3000`.

Available demos:

- **Complete Purchase**: creates a successful 2.7 s traced checkout flow
- **Fail Payment**: reports a simulated payment gateway timeout with context
- **Apply Coupon**: enter `CRASH` to trigger a frontend exception

## Configuration

Sentry is initialized for browser, server, and edge runtimes. Development tracing is configured at 100%; production tracing is configured at 10%.

Session Replay is configured with:

- 100% session replay sampling
- 100% replay capture for sessions containing an error
- Text and media capture enabled for this local learning environment

For a production deployment, Replay privacy and sampling settings should be tightened according to the application's data protection requirements.

> The repository contains a Sentry DSN for the learning project. Prefer environment variables and per-environment configuration before using this pattern in a real application.

## What This Demonstrates

- Observability is most valuable when telemetry is added at business boundaries, not only around generic HTTP requests.
- A trace should explain the user's journey and the time spent in individual operations.
- A useful error includes identity, tags, context, and severity, but should avoid sensitive personal or payment data.
- Breadcrumbs turn an exception into a sequence of meaningful events.
- Session Replay helps correlate technical evidence with the user action that triggered it.
- Different environments need different trace and replay sampling rates.

## Known Learning Limitations

- Stripe and database operations are simulated.
- The payment failure is deterministic and does not call an external provider.
- Replay privacy settings are intentionally permissive for this training environment.
- Production alert rules, dashboards, and release tracking are not fully documented here.
