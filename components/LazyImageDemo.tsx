'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';

interface LazyImageDemoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  label: string;
}

export default function LazyImageDemo({ 
  src, 
  alt, 
  width, 
  height, 
  className,
  label 
}: LazyImageDemoProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Trigger 50px before entering viewport
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} className="card-outline p-4">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-sm font-semibold text-primary">{label}</h3>
        <span className={`text-xs px-2 py-0.5 rounded ${
          isInView 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-gray-500/20 text-gray-400'
        }`}>
          {isInView ? 'In Viewport' : 'Not in View'}
        </span>
        <span className={`text-xs px-2 py-0.5 rounded ${
          isLoaded 
            ? 'bg-blue-500/20 text-blue-400' 
            : 'bg-yellow-500/20 text-yellow-400'
        }`}>
          {isLoaded ? 'Loaded' : 'Loading...'}
        </span>
      </div>
      <p className="text-xs text-secondary mb-2">
        {isInView 
          ? 'Image entered viewport - should load now' 
          : 'Scroll down to bring this image into view'}
      </p>
      <div className="relative">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={className}
          onLoad={() => setIsLoaded(true)}
          onLoadingComplete={() => setIsLoaded(true)}
        />
      </div>
    </div>
  );
}

