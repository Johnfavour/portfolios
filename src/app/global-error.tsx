"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "4rem 1.5rem" }}>
        <h1>Something went wrong</h1>
        <p>The error has been reported. You can try loading the page again.</p>
        <button onClick={reset} style={{ padding: "0.6rem 1.2rem", cursor: "pointer" }}>Try again</button>
      </body>
    </html>
  );
}
