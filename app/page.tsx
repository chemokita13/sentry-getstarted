"use client";

import { useState } from "react";
import * as Sentry from "@sentry/nextjs";

export default function CheckoutButton() {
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
    <div className="p-6 border rounded-lg max-w-sm space-y-4">
      <h2 className="text-lg font-semibold">Slow Checkout Simulation</h2>
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Processing..." : "Complete Purchase (2.7s)"}
      </button>
      {status && <p className="text-sm text-gray-600">{status}</p>}
    </div>
  );
}