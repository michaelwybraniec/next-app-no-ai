async function getData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/hello`, {
    cache: 'no-store' // or 'force-cache' for ISR
  });
  return res.json();
}

export default async function ApiDemoPage() {
  const data = await getData();
  return (
    <div className="container mx-auto max-w-3xl px-8 py-16">
      <h1 className="text-4xl font-semibold text-black dark:text-zinc-50 mb-8">
        API Demo
      </h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300 mb-4">
        This page demonstrates Next.js API routes (serverless functions).
      </p>
      <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded mt-6">
        <pre className="text-sm text-zinc-900 dark:text-zinc-50 overflow-x-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
}

