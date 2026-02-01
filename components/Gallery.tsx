import React, { useState } from 'react';
import Reveal from './Reveal';
import Lightbox from './Lightbox';
import { GALLERY_IMAGES } from '../constants';

// Helper component to handle individual image loading state
const GalleryItem: React.FC<{ 
  img: typeof GALLERY_IMAGES[0]; 
  index: number; 
  onClick: () => void;
}> = ({ img, index, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Reveal delay={index * 100} className={`${img.span} relative group overflow-hidden transition-all duration-500 hover:shadow-xl hover:z-10`}>
      <div 
        className={`w-full h-full relative overflow-hidden bg-gray-100 cursor-pointer ${!isLoaded ? 'animate-pulse' : ''}`}
        onClick={onClick}
      >
        <img 
          src={img.src} 
          alt={img.alt}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
            isLoaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-xl scale-110'
          }`}
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
           <span className="text-white font-serif italic text-xl tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.alt}</span>
        </div>
      </div>
    </Reveal>
  );
};

const Gallery: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  return (
    <section id="gallery" className="py-32 bg-white">
      {/* Lightbox Component */}
      <Lightbox 
        images={GALLERY_IMAGES}
        selectedIndex={currentImageIndex}
        isOpen={isLightboxOpen}
        onClose={closeLightbox}
        onNext={handleNext}
        onPrev={handlePrev}
      />

      <div className="container mx-auto px-6 md:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Visual Journal</span>
              <h2 className="font-serif text-4xl md:text-5xl text-charcoal">The <span className="italic">Experience</span></h2>
            </div>
            <p className="md:w-1/3 text-gray-500 font-light text-sm mt-6 md:mt-0 text-justify">
              Glimpses into our world of refined aesthetics, where every detail is curated to provide a moment of pure serenity.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
          {GALLERY_IMAGES.map((img, index) => (
            <GalleryItem 
              key={index} 
              img={img} 
              index={index} 
              onClick={() => openLightbox(index)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;