export default function PostPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  // In Next.js 15+, params is a Promise
  const { slug } = params as { slug: string };
  
  return (
    <div className="container mx-auto max-w-3xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-4">
        Post: {slug}
      </h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300">
        This is a dynamic route example! The slug parameter "{slug}" is extracted from the URL.
      </p>
      <div className="mt-8 p-4 bg-zinc-100 dark:bg-zinc-800 rounded">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <strong>Route:</strong> /posts/{slug}
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
          This demonstrates Next.js file-based routing with dynamic segments using the [slug] folder structure.
        </p>
      </div>
    </div>
  );
}

