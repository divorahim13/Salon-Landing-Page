import React, { useEffect } from 'react';
import { X, Clock, Check } from 'lucide-react';
import { Service } from '../types';
import Button from './Button';

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

const ServiceModal: React.FC<ServiceModalProps> = ({ service, isOpen, onClose }) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !service) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-white/60 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      ></div>

      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:h-auto animate-fade-in-up border border-gray-100">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/80 rounded-full hover:bg-white hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50"
          aria-label="Close modal"
        >
          <X size={24} strokeWidth={1} />
        </button>

        {/* Image Side */}
        <div className="md:w-1/2 h-64 md:h-auto relative">
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent md:hidden"></div>
          <div className="absolute bottom-4 left-4 md:hidden text-white">
            <h3 className="font-serif text-3xl">{service.title}</h3>
          </div>
        </div>

        {/* Content Side */}
        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="hidden md:block mb-2">
            <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold">Service Menu</span>
          </div>
          
          <h2 id="modal-title" className="hidden md:block font-serif text-4xl lg:text-5xl text-charcoal mb-6 leading-tight">
            {service.title}
          </h2>

          <div className="flex items-center space-x-6 mb-8 pb-8 border-b border-gray-100">
            <div className="flex items-center text-charcoal-light">
              <Clock size={18} className="mr-2 text-accent" />
              <span className="text-sm font-light">{service.duration}</span>
            </div>
            <div className="text-xl font-serif italic text-charcoal">
              {service.priceRange}
            </div>
          </div>

          <p className="text-charcoal-light font-light leading-relaxed mb-8 text-justify">
            {service.longDescription}
          </p>

          <div className="mb-10">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal mb-4">Treatment Highlights</h4>
            <ul className="grid grid-cols-1 gap-3">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm font-light text-gray-600">
                  <span className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center mr-3 text-accent">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <Button href="#booking" onClick={onClose} className="w-full justify-center">
              Book This Service
            </Button>
            <Button variant="outline" onClick={onClose} className="w-full justify-center">
              Close Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceModal;