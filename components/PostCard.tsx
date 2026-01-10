import Link from 'next/link';

interface PostCardProps {
  slug: string;
  title?: string;
  description?: string;
}

function formatSlug(slug: string): string {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function PostCard({ slug, title, description }: PostCardProps) {
  const displayTitle = title || formatSlug(slug);
  const displayDescription = description || `Read about ${formatSlug(slug).toLowerCase()}`;

  return (
    <Link
      href={`/posts/${slug}`}
      className="card block transition-opacity hover:opacity-80"
    >
      <h3 className="text-lg font-semibold text-primary mb-1.5">{displayTitle}</h3>
      <p className="text-secondary text-sm">{displayDescription}</p>
    </Link>
  );
}

