import { CouponBug } from "./components/CouponBug";
import { FailCheckoutButton } from "./components/FailCheckoutBtn";
import { SlowCheckoutButton } from "./components/SlowCheckoutBtn";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 p-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Sentry Checkout Scenarios</h1>
        <p className="text-gray-600">
          Trigger two different checkout monitoring scenarios.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <SlowCheckoutButton />
        <FailCheckoutButton />
        <CouponBug />
      </section>
    </main>
  );
}