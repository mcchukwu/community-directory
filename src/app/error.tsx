"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="error-state" role="alert">
        <h1>Something went wrong</h1>
        <p>
          The directory could not load this page. Try again, or start from the
          full directory.
        </p>
        <div className="error-actions">
          <button type="button" onClick={() => reset()}>
            Try again
          </button>
          <Link href="/">Back to the directory</Link>
        </div>
      </div>
    </main>
  );
}
