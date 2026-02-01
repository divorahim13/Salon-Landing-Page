import React, { useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const moveCursor = (e: MouseEvent) => {
      const posX = e.clientX;
      const posY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.left = `${posX}px`;
        dotRef.current.style.top = `${posY}px`;
      }
      
      // Add slight delay to outline for fluid feel
      if (outlineRef.current) {
        outlineRef.current.animate({
          left: `${posX}px`,
          top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
      }

      // Check for contrast requirement
      const target = e.target as HTMLElement;
      // We check if the element or any parent has the data-cursor="light" attribute
      const isDarkBackground = target.closest('[data-cursor="light"]');

      if (isDarkBackground) {
        if (dotRef.current) dotRef.current.style.backgroundColor = '#FFFFFF';
        if (outlineRef.current) outlineRef.current.style.borderColor = 'rgba(255, 255, 255, 0.5)';
      } else {
        if (dotRef.current) dotRef.current.style.backgroundColor = '#1A1A1A';
        if (outlineRef.current) outlineRef.current.style.borderColor = 'rgba(26, 26, 26, 0.4)';
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={outlineRef} className="cursor-outline hidden md:block" />
    </>
  );
};

export default CustomCursor;