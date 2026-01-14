'use client';

import { useState } from 'react';

interface CodeCardProps {
  code: string;
  language?: string;
}

export default function CodeCard({ code, language }: CodeCardProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="code-card">
      <div className="flex items-center justify-between mb-2">
        {language && (
          <span className="text-xs text-secondary uppercase tracking-wide">
            {language}
          </span>
        )}
        <button
          onClick={copyToClipboard}
          className="text-xs text-secondary hover:text-primary transition-colors px-2 py-1 rounded opacity-70 hover:opacity-100"
          aria-label="Copy code"
          title="Copy code"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

