import React from 'react';
import { Service } from '../types';
import Reveal from './Reveal';

interface ServiceCardProps {
  service: Service;
  index: number;
  onClick: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index, onClick }) => {
  const { Icon, title, description, priceRange } = service;
  
  return (
    <Reveal delay={index * 100}>
      <div 
        onClick={() => onClick(service)}
        className="group relative bg-white h-full p-8 md:p-12 border border-gray-100/50 hover:border-accent/50 transition-all duration-700 hover:shadow-[0_20px_40px_rgba(0,0,0,0.02)] flex flex-col items-start overflow-hidden cursor-pointer"
      >
        
        {/* Background hover effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary rounded-bl-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700 ease-out z-0"></div>
        
        <div className="relative z-10 mb-8 p-0 text-charcoal group-hover:text-accent transition-colors duration-500">
          <Icon size={32} strokeWidth={1} />
        </div>
        
        <h3 className="relative z-10 font-serif text-3xl text-charcoal mb-4 group-hover:translate-x-2 transition-transform duration-500">
          {title}
        </h3>
        
        <p className="relative z-10 font-sans text-charcoal-light leading-relaxed mb-8 font-light text-sm tracking-wide opacity-80">
          {description}
        </p>
        
        <div className="relative z-10 mt-auto flex items-center justify-between w-full border-t border-gray-100 pt-6 group-hover:border-accent/30 transition-colors duration-500">
          <span className="font-serif italic text-charcoal group-hover:text-accent transition-colors duration-300">
            {priceRange}
          </span>
          <span className="text-xs uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 delay-100 text-charcoal group-hover:text-accent">
            View Details
          </span>
        </div>
      </div>
    </Reveal>
  );
};

export default ServiceCard;