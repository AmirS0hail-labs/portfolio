/**
 * Custom 404 page — shown when a route doesn't match any existing page.
 */

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-bold text-neutral-300 dark:text-neutral-700 mb-4">404</p>
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
        Page not found
      </h1>
      <p className="text-neutral-600 dark:text-neutral-400 mb-6 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/">
        <Button variant="primary">Back to Home</Button>
      </Link>
    </div>
    </div>
  );
}
