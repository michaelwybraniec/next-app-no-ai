'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <h2 className="text-2xl font-semibold text-black dark:text-zinc-50 mb-4">
        Something went wrong!
      </h2>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6">
        {error.message || 'An unexpected error occurred'}
      </p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black rounded hover:opacity-80 transition-opacity"
      >
        Try again
      </button>
    </div>
  );
}

