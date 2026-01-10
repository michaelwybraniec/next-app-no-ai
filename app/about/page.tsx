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
    <div className="container mx-auto max-w-4xl px-8 py-16">
      <h1 className="text-4xl font-semibold mb-4" style={{ color: 'var(--foreground)' }}>
        About Me
      </h1>
      <p className="text-lg mb-8" style={{ color: 'var(--card-text-secondary)' }}>
        Learn about Michael, AWP (Agentic Workflow Protocol), and ONE-FRONT.COM.
      </p>
      
      <div className="card-info mb-8">
        <p className="text-sm mb-2">
          <strong>What's happening:</strong> This is a Server Component. It renders on the server,
          requires no client-side JavaScript, and is perfect for static content like this.
        </p>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>Check the page source - all content is in the initial HTML!</li>
          <li>No client-side JavaScript needed for this page</li>
          <li>Better SEO and faster initial load</li>
        </ul>
      </div>
      
      <div className="space-y-6">
        <section className="card">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            Michael
          </h2>
          <p className="text-secondary">
            Hi, I'm Michael. I'm passionate about building modern web applications 
            and exploring innovative development workflows. I believe in creating 
            efficient, maintainable code that follows best practices and leverages 
            cutting-edge technologies.
          </p>
        </section>

        <section className="card">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            AWP (Agentic Workflow Protocol)
          </h2>
          <p className="text-secondary mb-3">
            AWP, or Agentic Workflow Protocol, is a structured approach to development 
            that emphasizes clear communication, systematic workflows, and collaborative 
            processes between human developers and AI assistants. It helps maintain 
            consistency, track progress, and ensure quality throughout the development 
            lifecycle.
          </p>
          <p className="text-secondary">
            The protocol focuses on following defined sequences like update → commit → next, 
            ensuring that each step is properly documented and reviewed before moving forward. 
            This creates a more predictable and manageable development experience.
          </p>
        </section>

        <section className="card">
          <h2 className="text-2xl font-semibold text-primary mb-4">
            ONE-FRONT.COM
          </h2>
          <p className="text-secondary mb-3">
            ONE-FRONT.COM represents a unified approach to frontend development, bringing 
            together modern tools, best practices, and streamlined workflows. It's about 
            creating cohesive, performant, and user-friendly web experiences.
          </p>
          <p className="text-secondary">
            The platform focuses on leveraging the latest technologies and frameworks 
            to build scalable applications that meet both user needs and business objectives.
          </p>
        </section>
      </div>
    </div>
  );
}

