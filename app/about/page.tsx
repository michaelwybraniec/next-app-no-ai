import type { Metadata } from "next";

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

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Michael, AWP (Agentic Workflow Protocol), and ONE-FRONT.COM. Discover the philosophy behind modern web development workflows and collaborative development processes.",
  keywords: ["About", "Michael", "AWP", "Agentic Workflow Protocol", "ONE-FRONT.COM", "Web Development", "Development Workflow"],
  openGraph: {
    title: "About | Zendecoder",
    description: "Learn about Michael, AWP (Agentic Workflow Protocol), and ONE-FRONT.COM. Discover modern web development workflows.",
    url: "https://zendecoder.com/about",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About | Zendecoder",
    description: "Learn about Michael, AWP (Agentic Workflow Protocol), and ONE-FRONT.COM.",
  },
};

export default function AboutPage() {
  return (
    <div className="page-container">
      <h1>About Me</h1>
      <p className="text-secondary">Learn about Michael, AWP (Agentic Workflow Protocol), and ONE-FRONT.COM.</p>
      
      <div className="card-info">
        <p className="text-sm">
          <strong>What&apos;s happening:</strong> This is a Server Component. It renders on the server,
          requires no client-side JavaScript, and is perfect for static content like this.
        </p>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>Check the page source - all content is in the initial HTML!</li>
          <li>No client-side JavaScript needed for this page</li>
          <li>Better SEO and faster initial load</li>
          <li>This page includes SEO metadata (title, description, Open Graph, Twitter cards) - view page source to see it!</li>
        </ul>
      </div>
      
      <div className="space-y-4">
        <section className="card">
          <h2 className="text-xl font-semibold text-primary">Michael</h2>
          <p className="text-secondary">
            Hi, I&apos;m Michael. I&apos;m passionate about building modern web applications 
            and exploring innovative development workflows. I believe in creating 
            efficient, maintainable code that follows best practices and leverages 
            cutting-edge technologies.
          </p>
        </section>

        <section className="card">
          <h2 className="text-xl font-semibold text-primary">AWP</h2>
          <p className="text-secondary">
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
          <h2 className="text-xl font-semibold text-primary">ONE-FRONT.COM</h2>
          <p className="text-secondary">
            ONE-FRONT.COM represents a unified approach to frontend development, bringing 
            together modern tools, best practices, and streamlined workflows. It&apos;s about 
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

