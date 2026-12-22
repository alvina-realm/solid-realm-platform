'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/Button';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const router = useRouter();
  const [isRetrying, startTransition] = useTransition();

  useEffect(() => {
    console.error(error);
  }, [error]);

  const retry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <main className="page-container">
      <p className="text-subtitle mt-8">
        Something went wrong while loading this page.
      </p>
      <Button
        onClick={retry}
        isLoading={isRetrying}
        loadingLabel="Retrying..."
        className="mt-6"
      >
        Try again
      </Button>
    </main>
  );
}
