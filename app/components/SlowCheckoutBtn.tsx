"use client";

import { useState } from "react";
import * as Sentry from "@sentry/nextjs";

export function SlowCheckoutButton() {
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    setStatus("Processing payment...");

    await Sentry.startSpan(
      {
        name: "Checkout Flow (Frontend)",
        op: "ui.action.click",
      },
      async () => {
        try {
          const res = await fetch("/api/checkout", {
            method: "POST",
          });
          const data = await res.json();
          setStatus(data.message);
        } catch (error) {
          Sentry.captureException(error);
          setStatus("Error processing payment");
        } finally {
          setLoading(false);
        }
      }
    );
  };

  return (
    <div className="space-y-4 rounded-lg border p-6">
      <h2 className="text-lg font-semibold">Slow Checkout Simulation</h2>
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Processing..." : "Complete Purchase (2.7s)"}
      </button>
      {status && <p className="text-sm text-gray-600">{status}</p>}
    </div>
  );
}
