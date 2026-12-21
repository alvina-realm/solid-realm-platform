'use client';

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="page-container">
      <p className="text-subtitle mt-8">
        Something went wrong while loading this page.
      </p>
      <button type="button" onClick={reset} className="btn-base mt-6">
        Try again
      </button>
    </main>
  );
}
