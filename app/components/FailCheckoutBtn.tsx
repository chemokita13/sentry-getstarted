"use client";

import { useState } from "react";

export function FailCheckoutButton() {
  const [status, setStatus] = useState<string>("");

  const handleFail = async () => {
    setStatus("Sending payment...");
    const res = await fetch("/api/checkout-fail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ method: "stripe", amount: 149.99 }),
    });
    const data = await res.json();
    setStatus(data.message);
  };

  return (
    <div className="p-6 border rounded-lg max-w-sm space-y-4">
      <h2 className="text-lg font-semibold">Simulation: Payment Failure with Context</h2>
      <button
        onClick={handleFail}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Fail Payment (149.99€)
      </button>
      {status && <p className="text-sm text-gray-600">{status}</p>}
    </div>
  );
}