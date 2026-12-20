import * as Sentry from "@sentry/nextjs";
Sentry.init({
  dsn: "https://ed81f6f45fd8e8c8d18c1b71c9fc4753@o4512633594839040.ingest.de.sentry.io/4512633624723536",
  // Enables Tracing.
  // Capture 100% in dev, 10% in production
  // Adjust based on your traffic volume
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,
});