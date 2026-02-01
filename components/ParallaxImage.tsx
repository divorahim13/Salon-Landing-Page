import React, { useEffect, useRef } from 'react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number; // 0 to 1, determines how fast the image moves relative to scroll
  className?: string; // Applied to the image
  containerClassName?: string; // Applied to the container
  priority?: boolean;
}

const ParallaxImage: React.FC<ParallaxImageProps> = ({ 
  src, 
  alt, 
  speed = 0.3, 
  className = "", 
  containerClassName = "",
  priority = false 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Use requestAnimationFrame for smooth performance
    const updateParallax = () => {
      if (!containerRef.current || !imgRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Only animate if in viewport (with buffer)
      if (rect.bottom > -100 && rect.top < viewportHeight + 100) {
        // Calculate vertical offset
        // As user scrolls down (rect.top becomes negative), we translate Y positively (down)
        // effectively making the image move slower than the page scroll.
        const yPos = rect.top * speed * -1;
        
        // Scale is needed to ensure the image covers the area even when translated
        imgRef.current.style.transform = `translate3d(0, ${yPos}px, 0) scale(1.15)`;
      }
    };

    const onScroll = () => window.requestAnimationFrame(updateParallax);
    
    window.addEventListener('scroll', onScroll);
    updateParallax(); // Initial positioning

    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${containerClassName}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`w-full h-full object-cover will-change-transform transition-opacity duration-700 ${className}`}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
};

export default ParallaxImage;