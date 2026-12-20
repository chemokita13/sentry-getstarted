import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";

export async function POST(request: Request) {
  const body = await request.json();

  try {
    // Simulate a payment gateway failure
    throw new Error("PaymentGatewayError: Timeout waiting for Stripe webhook");
  } catch (error) {
    Sentry.withScope((scope) => {
      // 1. Who was affected? (Appears in the main error panel)
      scope.setUser({
        id: "user_9876",
        email: "test.customer@example.com",
        username: "demo_buyer",
      });

      // 2. Tags: short, indexable values for filtering and searching in Sentry
      scope.setTag("payment_method", body.method || "stripe");
      scope.setTag("plan", "pro_tier");

      // 3. Context: JSON object with extra details (not indexed, but valuable for debugging)
      scope.setContext("checkout_details", {
        cart_value: body.amount || 149.99,
        currency: "EUR",
        items_count: 3,
      });

      // 4. Severity level (fatal, error, warning, info)
      scope.setLevel("error");

      Sentry.captureException(error);
    });

    return NextResponse.json(
      { success: false, message: "Payment failed (reported to Sentry)" },
      { status: 500 }
    );
  }
}