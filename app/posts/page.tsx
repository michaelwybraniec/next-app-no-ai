import Link from 'next/link';

export default function PostsPage() {
  const posts = ['hello-world', 'nextjs-demo', 'react-19'];
  
  return (
    <div className="container mx-auto max-w-3xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-8">
        Posts
      </h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-6">
        Click on any post to see dynamic routing in action:
      </p>
      <ul className="space-y-3">
        {posts.map((slug) => (
          <li key={slug}>
            <Link
              href={`/posts/${slug}`}
              className="text-lg text-blue-600 dark:text-blue-400 hover:underline transition-colors"
            >
              {slug}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

