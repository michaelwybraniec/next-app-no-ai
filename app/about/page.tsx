/**
 * About Page - Server Component Example
 * 
 * This page is a Server Component (default in Next.js App Router).
 * It demonstrates:
 * - Server-side rendering (SSR)
 * - No client-side JavaScript needed
 * - Better SEO (content in initial HTML)
 * - Fast initial load
 * 
 * Notice: This page has no 'use client' directive because it doesn't
 * need interactivity, hooks, or browser APIs.
 */

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl px-8 py-16">
      <h1 className="text-4xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
        About Me
      </h1>
      
      <div className="card-info mb-8">
        <p className="text-sm">
          <strong>Note:</strong> This is a Server Component. It renders on the server,
          requires no client-side JavaScript, and is perfect for static content like this.
          Check the page source - all content is in the initial HTML!
        </p>
      </div>
      
      <div className="space-y-6 text-lg leading-relaxed" style={{ color: 'var(--card-text-secondary)' }}>
        <section>
          <h2 className="text-2xl font-semibold mb-3" style={{ color: 'var(--foreground)' }}>
            Michael
          </h2>
          <p>
            Hi, I'm Michael. I'm passionate about building modern web applications 
            and exploring innovative development workflows. I believe in creating 
            efficient, maintainable code that follows best practices and leverages 
            cutting-edge technologies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3" style={{ color: 'var(--foreground)' }}>
            AWP (Agentic Workflow Protocol)
          </h2>
          <p>
            AWP, or Agentic Workflow Protocol, is a structured approach to development 
            that emphasizes clear communication, systematic workflows, and collaborative 
            processes between human developers and AI assistants. It helps maintain 
            consistency, track progress, and ensure quality throughout the development 
            lifecycle.
          </p>
          <p className="mt-3">
            The protocol focuses on following defined sequences like update → commit → next, 
            ensuring that each step is properly documented and reviewed before moving forward. 
            This creates a more predictable and manageable development experience.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3" style={{ color: 'var(--foreground)' }}>
            ONE-FRONT.COM
          </h2>
          <p>
            ONE-FRONT.COM represents a unified approach to frontend development, bringing 
            together modern tools, best practices, and streamlined workflows. It's about 
            creating cohesive, performant, and user-friendly web experiences.
          </p>
          <p className="mt-3">
            The platform focuses on leveraging the latest technologies and frameworks 
            to build scalable applications that meet both user needs and business objectives.
          </p>
        </section>
      </div>
    </div>
  );
}

