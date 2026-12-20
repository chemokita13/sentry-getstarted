"use client";

import { useState } from "react";
import * as Sentry from "@sentry/nextjs";

export function CouponBug() {
  const [coupon, setCoupon] = useState("");
  const [status, setStatus] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();

    // Add a breadcrumb before validation
    Sentry.addBreadcrumb({
      category: "ui.coupon",
      message: `User tried to apply coupon: "${coupon}"`,
      level: "info",
    });

    if (coupon.trim().toUpperCase() === "CRASH") {
      // Another warning breadcrumb just before the failure
      Sentry.addBreadcrumb({
        category: "validation",
        message: "Malformed coupon detected that breaks the discount calculation",
        level: "warning",
      });

      setStatus("Critical error applying coupon!");
      // Simulate a typical JavaScript bug in the frontend
      const brokenDiscount: any = null;
      brokenDiscount.apply(); // This throws TypeError: Cannot read properties of null
    } else {
      setStatus(`Coupon "${coupon || "empty"}" is invalid. Try CRASH`);
    }
  };

  return (
    <div className="p-6 border rounded-lg max-w-sm space-y-4">
      <h2 className="text-lg font-semibold">Simulation: Session Replay</h2>
      <form onSubmit={handleApplyCoupon} className="space-y-3">
        <input
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder="Type CRASH and submit..."
          className="w-full px-3 py-2 border rounded text-white bg-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Apply coupon
        </button>
      </form>
      {status && <p className="text-sm text-gray-600">{status}</p>}
    </div>
  );
}