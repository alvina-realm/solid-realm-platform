'use client';

import { Button } from '@/components/ui/Button';

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="page-container">
      <p className="text-subtitle mt-8">
        Something went wrong while loading this page.
      </p>
      <Button onClick={reset} className="mt-6">
        Try again
      </Button>
    </main>
  );
}
