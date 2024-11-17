"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ResourceErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ResourceError({ error, reset }: ResourceErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="error-state" role="alert">
        <h1>This resource could not be loaded</h1>
        <p>
          The rest of the directory is still available. Try again, or go back
          to the full list.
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
