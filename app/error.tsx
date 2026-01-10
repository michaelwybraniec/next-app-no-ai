'use client';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
        Something went wrong!
      </h2>
      <p className="mb-6" style={{ color: 'var(--card-text-secondary)' }}>
        {error.message || 'An unexpected error occurred'}
      </p>
      <button
        onClick={reset}
        className="px-4 py-2 rounded"
        style={{ background: 'var(--button-bg)', color: 'var(--button-text)' }}
      >
        Try again
      </button>
    </div>
  );
}

