'use client';

import { useEffect, useState, useRef } from 'react';

interface Tilt3DProps {
  children: React.ReactNode;
}

export default function Tilt3D({ children }: Tilt3DProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    if (!mountedRef.current || !containerRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Use viewport center as reference for global cursor tracking
      const viewportCenterX = window.innerWidth / 2;
      const viewportCenterY = window.innerHeight / 2;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Calculate distance from viewport center (for global tilt)
      const globalDeltaX = mouseX - viewportCenterX;
      const globalDeltaY = mouseY - viewportCenterY;

      // Max distance from viewport center (to corner)
      const maxViewportDist = Math.sqrt(
        Math.pow(viewportCenterX, 2) + Math.pow(viewportCenterY, 2)
      );

      // Always calculate scale based on distance from header center (even when not hovering)
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Calculate distance from header center
        const deltaX = mouseX - centerX;
        const deltaY = mouseY - centerY;

        // Use viewport dimensions as max distance reference (so it works even when cursor is far)
        const maxViewportDistance = Math.sqrt(
          Math.pow(window.innerWidth, 2) + Math.pow(window.innerHeight, 2)
        );

        // Calculate scale based on distance from header center (closer = smaller, more linear)
        const distanceFromHeader = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const normalizedDistance = Math.min(1, distanceFromHeader / (maxViewportDistance * 0.5));
        // Scale from 0.65 (when close/center) to 1.0 (when far) - more scale out when near
        const calculatedScale = 0.65 + (normalizedDistance * 0.35);
        setScale(calculatedScale);

        // Tilt calculation (only when header exists)
        // Calculate max distance (to corner of header) for tilt
        const maxDist = Math.sqrt(
          Math.pow(rect.width / 2, 2) + Math.pow(rect.height / 2, 2)
        );
        
        const maxTilt = 8;
        const localTiltX = (deltaY / maxDist) * maxTilt * 0.7; // 70% weight for local
        const localTiltY = (deltaX / maxDist) * maxTilt * 0.7;
        
        const globalTiltX = (globalDeltaY / maxViewportDist) * maxTilt * 0.3; // 30% weight for global
        const globalTiltY = (globalDeltaX / maxViewportDist) * maxTilt * 0.3;

        setTilt({ 
          x: localTiltX + globalTiltX, 
          y: localTiltY + globalTiltY 
        });
      } else {
        // If header doesn't exist yet, use default scale
        setScale(1.0);
      }
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    // Track cursor globally on the screen
    window.addEventListener('mousemove', handleMouseMove);

    // Add hover listeners to container
    const container = containerRef.current;
    if (container) {
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (container) {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  // When hovering, add scared effect: quick shrink, shake, and tilt away
  // Apply scared scale reduction on top of the distance-based scale
  const scaredScale = isHovering ? scale * 0.82 : scale;
  const scaredTiltX = isHovering ? tilt.x * 1.5 : tilt.x; // Tilt away more
  const scaredTiltY = isHovering ? tilt.y * 1.5 : tilt.y;

  return (
    <div
      ref={containerRef}
      style={{
        display: 'inline-block',
        transformStyle: 'preserve-3d',
        transition: isHovering 
          ? 'transform 0.1s cubic-bezier(0.34, 1.56, 0.64, 1), scale 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)' 
          : 'transform 0.05s linear, scale 0.05s linear',
        transform: `perspective(1000px) rotateX(${-scaredTiltX}deg) rotateY(${scaredTiltY}deg) scale(${scaredScale})`,
      }}
    >
      {children}
    </div>
  );
}
