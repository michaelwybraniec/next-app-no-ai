import Image from 'next/image';

export default function Gallery() {
  return (
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-8">
        Image Gallery
      </h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-8">
        This page demonstrates Next.js automatic image optimization using the{' '}
        <code className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
          next/image
        </code>{' '}
        component. Images are automatically optimized to WebP/AVIF formats and
        lazy-loaded for better performance.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Image
            src="/next.svg"
            alt="Next.js Logo"
            width={400}
            height={200}
            priority
            className="dark:invert"
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Priority image (loads immediately)
          </p>
        </div>
        <div className="space-y-2">
          <Image
            src="/vercel.svg"
            alt="Vercel Logo"
            width={400}
            height={200}
            className="dark:invert"
          />
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Lazy-loaded image
          </p>
        </div>
      </div>
    </div>
  );
}

