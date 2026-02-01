import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  images: { src: string; alt: string }[];
  selectedIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ 
  images, 
  selectedIndex, 
  isOpen, 
  onClose,
  onNext,
  onPrev 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Reset loading state when index changes to trigger fade animation again
  useEffect(() => {
    if (isOpen) {
      setIsLoaded(false);
    }
  }, [selectedIndex, isOpen]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onNext, onPrev]);

  // Ensure selectedIndex is valid before accessing array
  const safeIndex = Math.max(0, Math.min(selectedIndex, images.length - 1));
  const currentImage = images[safeIndex];

  if (!currentImage) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md transition-all duration-500 ease-in-out ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}
    >
      
      {/* Close Button */}
      <button 
        onClick={onClose}
        className={`absolute top-6 right-6 z-20 text-white/70 hover:text-white transition-all duration-300 p-2 rounded-full hover:bg-white/10 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
        aria-label="Close Lightbox"
      >
        <X size={32} strokeWidth={1} />
      </button>

      {/* Navigation - Prev */}
      <button 
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className={`absolute left-2 md:left-8 z-20 text-white/50 hover:text-white transition-all duration-300 p-2 rounded-full hover:bg-white/10 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
        aria-label="Previous Image"
      >
        <ChevronLeft size={32} className="md:w-12 md:h-12" strokeWidth={0.5} />
      </button>

      {/* Navigation - Next */}
      <button 
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className={`absolute right-2 md:right-8 z-20 text-white/50 hover:text-white transition-all duration-300 p-2 rounded-full hover:bg-white/10 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
        aria-label="Next Image"
      >
        <ChevronRight size={32} className="md:w-12 md:h-12" strokeWidth={0.5} />
      </button>

      {/* Main Image Container */}
      <div 
        className="relative w-full h-full flex items-center justify-center p-4 md:p-20 cursor-default"
        onClick={onClose} 
      >
        <img 
          src={currentImage.src} 
          alt={currentImage.alt}
          className={`max-w-full max-h-full object-contain shadow-2xl transition-all duration-700 ease-out select-none transform ${
            isLoaded && isOpen ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-95 blur-sm'
          }`}
          onLoad={() => setIsLoaded(true)}
          onClick={(e) => e.stopPropagation()} 
        />
        
        {/* Caption */}
        <div className={`absolute bottom-8 left-0 w-full text-center pointer-events-none px-4 transition-all duration-500 delay-200 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-white/90 font-serif italic text-xl tracking-wider">{currentImage.alt}</p>
            <p className="text-white/40 text-xs uppercase tracking-widest mt-2">{safeIndex + 1} / {images.length}</p>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;