import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";

// Simulation of a delay
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST() {
  return await Sentry.startSpan(
    {
      name: "POST /api/checkout",
      op: "http.server",
    },
    async () => {
      // 1. Simulate a database query to validate the stock of the items in the cart (fast: 200ms)
      await Sentry.startSpan(
        { name: "Validate cart stock", op: "db.query" },
        async () => {
          await sleep(200);
        }
      );

      // 2. Simulate an external payment gateway (slow: 2.5s)
      await Sentry.startSpan(
        { name: "Process payment through external gateway (Stripe)", op: "http.client" },
        async () => {
          await sleep(2500);
        }
      );

      return NextResponse.json({
        success: true,
        message: "Payment processed successfully",
      });
    }
  );
}