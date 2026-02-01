import React, { useState } from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, ArrowRight, Star, ArrowDown, Clock, Calendar, Check, Loader2 } from 'lucide-react';
import Navbar from './components/Navbar';
import ServiceCard from './components/ServiceCard';
import ServiceModal from './components/ServiceModal';
import Button from './components/Button';
import Reveal from './components/Reveal';
import CustomCursor from './components/CustomCursor';
import ParallaxImage from './components/ParallaxImage';
import Gallery from './components/Gallery';
import { SERVICES, TESTIMONIALS } from './constants';
import { Service } from './types';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isBookingSubmitted, setIsBookingSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const FOOTER_LINKS = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Our Story', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#booking' },
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsBookingSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-primary font-sans text-charcoal overflow-x-hidden selection:bg-accent selection:text-white">
      <CustomCursor />
      <Navbar />
      
      {/* Service Detail Modal */}
      <ServiceModal 
        service={selectedService} 
        isOpen={!!selectedService} 
        onClose={() => setSelectedService(null)} 
      />

      {/* Hero Section */}
      <section id="hero" className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          {/* Increased opacity of white overlay to improve contrast for dark text */}
          <div className="absolute inset-0 bg-white/70 z-10 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/90 z-10"></div>
          <ParallaxImage 
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop" 
            alt="Luxury Salon Interior" 
            speed={0.4}
            priority={true}
          />
        </div>

        <div className="relative z-20 container mx-auto px-6 text-center">
          <Reveal>
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-charcoal mb-6 leading-[0.9] tracking-tight drop-shadow-sm">
              Pure <span className="italic font-light text-charcoal/80">Esthétique</span>
            </h1>
          </Reveal>
          
          <Reveal delay={200}>
            <p className="font-sans text-charcoal font-medium text-xs md:text-sm tracking-[0.4em] uppercase max-w-lg mx-auto mb-12 opacity-90 text-shadow-sm">
              Where timeless beauty meets modern luxury
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button href="#booking" className="min-w-[200px]">
                Reserve Now
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Scroll Indicator */}
        <a href="#about" className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce duration-[3000ms] opacity-50 cursor-pointer text-charcoal hover:text-accent transition-colors" aria-label="Scroll Down">
           <ArrowDown size={24} strokeWidth={1} />
        </a>
      </section>

      {/* Marquee Section */}
      <div className="bg-charcoal text-white py-4 overflow-hidden border-y border-white/10 select-none" data-cursor="light">
        <div className="whitespace-nowrap animate-marquee flex items-center w-max">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="text-sm md:text-base uppercase tracking-[0.4em] mx-8 font-light flex items-center">
              Beauty <span className="text-accent mx-4">•</span> Wellness <span className="text-accent mx-4">•</span> Elegance <span className="text-accent mx-4">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* About / Introduction */}
      <section id="about" className="py-32 bg-white relative">
        <div className="container mx-auto px-6 md:px-12">
           <div className="flex flex-col md:flex-row items-end gap-12 mb-24">
             <div className="md:w-2/3">
                <Reveal>
                  <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold mb-6 block">The Philosophy</span>
                  <h2 className="font-serif text-4xl md:text-6xl leading-[1.1] text-charcoal">
                    We believe in the art of <br/> 
                    <span className="italic ml-8">understated luxury.</span>
                  </h2>
                </Reveal>
             </div>
             <div className="md:w-1/3">
               <Reveal delay={200}>
                 <p className="text-charcoal-light font-light leading-relaxed text-sm md:text-base text-justify">
                   Founded on the principles of precision and grace, Éclat is more than a salon—it is a sanctuary. We strip away the unnecessary to reveal the essential beauty that resides within you.
                 </p>
                 <div className="mt-8 h-px w-full bg-gray-200 relative overflow-hidden">
                   <div className="absolute left-0 top-0 h-full w-1/3 bg-accent"></div>
                 </div>
               </Reveal>
             </div>
           </div>

           <Reveal delay={300}>
            <div className="w-full h-[600px] overflow-hidden relative group">
              {/* Reliable image for salon detail */}
              <img 
                src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=2000&auto=format&fit=crop" 
                alt="Salon Detail" 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-10 bg-white/90 backdrop-blur-sm max-w-md m-6 hidden md:block border border-gray-100 shadow-xl">
                <p className="font-serif italic text-2xl mb-2 text-charcoal">"Simplicity is the keynote of all true elegance."</p>
                <p className="text-xs uppercase tracking-widest text-gray-500">— Coco Chanel</p>
              </div>
            </div>
           </Reveal>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-secondary relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex justify-between items-end mb-20">
            <Reveal>
              <h2 className="font-serif text-5xl md:text-6xl text-charcoal">Menu</h2>
            </Reveal>
            <Reveal delay={100}>
              <Button variant="text" href="#booking" className="hidden md:flex group">
                View Full Menu <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200 border border-gray-200 bg-white shadow-sm">
            {SERVICES.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={index} 
                onClick={setSelectedService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-charcoal text-secondary overflow-hidden relative" data-cursor="light">
         {/* Abstract background shapes */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

         <div className="container mx-auto px-6 md:px-12 relative z-10">
            <Reveal>
              <div className="text-center mb-24">
                <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Testimonials</span>
                <h2 className="font-serif text-4xl md:text-5xl">Voices of <span className="italic">Éclat</span></h2>
              </div>
            </Reveal>

            {/* Changed grid items to flex-col to align authors at the bottom */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
              {TESTIMONIALS.map((testimonial, i) => (
                <Reveal key={testimonial.id} delay={i * 150} className="relative flex flex-col h-full">
                  <div className="opacity-20 absolute -top-10 -left-6 font-serif text-[120px] leading-none text-accent select-none">"</div>
                  
                  {/* flex-grow pushes the author section down */}
                  <p className="font-serif text-xl md:text-2xl leading-relaxed mb-8 relative z-10 font-light opacity-90 flex-grow">
                    {testimonial.quote}
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-px bg-accent/50"></div>
                    <div>
                      <span className="block text-sm uppercase tracking-widest font-bold">{testimonial.author}</span>
                      <span className="block text-xs text-gray-400 mt-1">{testimonial.location}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
         </div>
      </section>

      {/* Redesigned Contact / Booking Section */}
      <section id="booking" className="py-32 relative bg-white overflow-hidden">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <ParallaxImage 
               src="https://images.unsplash.com/photo-1582094954966-766ef2d905f5?q=80&w=2000&auto=format&fit=crop"
               alt="Booking Ambience"
               speed={0.1}
               className="grayscale opacity-10"
             />
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
           <Reveal>
             <div className="bg-white/80 backdrop-blur-md border border-gray-100 shadow-2xl overflow-hidden max-w-6xl mx-auto flex flex-col md:flex-row min-h-[600px]">
               
               {/* Contact Info Side */}
               <div className="md:w-5/12 p-10 md:p-16 bg-charcoal text-white flex flex-col justify-between relative overflow-hidden" data-cursor="light">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                 
                 <div>
                   <h3 className="font-serif text-3xl mb-2">Reservations</h3>
                   <p className="text-gray-400 font-light text-sm mb-12">
                     Our concierge team is at your disposal to arrange your bespoke experience.
                   </p>
                   
                   <div className="space-y-8">
                     <div className="flex items-start gap-4">
                       <Clock className="w-5 h-5 text-accent mt-1" />
                       <div>
                         <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Opening Hours</h4>
                         <p className="text-gray-300 font-light text-sm">Mon - Fri: 10am - 8pm</p>
                         <p className="text-gray-300 font-light text-sm">Sat: 9am - 6pm</p>
                         <p className="text-gray-300 font-light text-sm">Sun: Closed</p>
                       </div>
                     </div>
                     
                     <div className="flex items-start gap-4">
                       <Phone className="w-5 h-5 text-accent mt-1" />
                       <div>
                         <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Direct Line</h4>
                         <p className="font-serif text-xl">+1 (555) 123-4567</p>
                       </div>
                     </div>

                     <div className="flex items-start gap-4">
                       <MapPin className="w-5 h-5 text-accent mt-1" />
                       <div>
                         <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Location</h4>
                         <p className="text-gray-300 font-light text-sm">123 Luxury Ave, Beverly Hills, CA 90210</p>
                       </div>
                     </div>
                   </div>
                 </div>

                 <div className="mt-12">
                   <p className="text-accent text-xs tracking-widest uppercase">Éclat Salon & Spa</p>
                 </div>
               </div>

               {/* Form / Success Side */}
               <div className="md:w-7/12 p-10 md:p-16 bg-white flex flex-col justify-center">
                 {!isBookingSubmitted ? (
                   <div className="animate-fade-in w-full">
                     <h3 className="font-serif text-3xl text-charcoal mb-8">Request an Appointment</h3>
                     
                     <form className="space-y-8" onSubmit={handleBookingSubmit}>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div className="group">
                           <input 
                             type="text" 
                             name="firstName"
                             required
                             autoComplete="given-name"
                             placeholder="First Name"
                             aria-label="First Name"
                             className="w-full border-b border-gray-300 py-3 text-charcoal focus:border-accent focus:outline-none transition-colors bg-transparent placeholder-gray-400 font-light"
                           />
                         </div>
                         <div className="group">
                           <input 
                             type="text" 
                             name="lastName"
                             required
                             autoComplete="family-name"
                             placeholder="Last Name"
                             aria-label="Last Name"
                             className="w-full border-b border-gray-300 py-3 text-charcoal focus:border-accent focus:outline-none transition-colors bg-transparent placeholder-gray-400 font-light"
                           />
                         </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="group">
                             <input 
                               type="tel" 
                               name="phone"
                               required
                               autoComplete="tel"
                               pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                               title="Format: 123-456-7890"
                               placeholder="Phone (123-456-7890)"
                               aria-label="Phone Number"
                               className="w-full border-b border-gray-300 py-3 text-charcoal focus:border-accent focus:outline-none transition-colors bg-transparent placeholder-gray-400 font-light"
                             />
                          </div>
                          <div className="group">
                             <input 
                               type="email" 
                               name="email"
                               required
                               autoComplete="email"
                               placeholder="Email Address"
                               aria-label="Email Address"
                               className="w-full border-b border-gray-300 py-3 text-charcoal focus:border-accent focus:outline-none transition-colors bg-transparent placeholder-gray-400 font-light"
                             />
                          </div>
                       </div>

                       <div className="group">
                         <select 
                            required 
                            name="service"
                            aria-label="Select Service"
                            className="w-full border-b border-gray-300 py-3 text-charcoal focus:border-accent focus:outline-none transition-colors bg-transparent font-light cursor-pointer"
                         >
                           <option value="" disabled selected>Select Service Interest</option>
                           <option value="hair">Couture Styling</option>
                           <option value="facial">Radiance Facials</option>
                           <option value="nails">Artisan Manicure</option>
                           <option value="massage">Holistic Therapy</option>
                         </select>
                       </div>

                       <div className="group">
                          <input 
                            type="date" 
                            name="date"
                            required
                            aria-label="Preferred Date"
                            className="w-full border-b border-gray-300 py-3 text-charcoal focus:border-accent focus:outline-none transition-colors bg-transparent font-light placeholder-gray-400"
                          />
                       </div>

                       <div className="pt-4">
                         <button 
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center justify-center px-8 py-3 transition-all duration-300 ease-out font-sans tracking-wide text-sm font-semibold uppercase bg-charcoal text-white hover:bg-accent hover:text-white shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed w-full md:w-auto"
                         >
                           {isSubmitting ? (
                             <>
                               <Loader2 className="animate-spin mr-2 h-4 w-4" />
                               Processing...
                             </>
                           ) : (
                             "Request Availability"
                           )}
                         </button>
                         <p className="text-xs text-gray-400 mt-4 font-light">
                           *Our concierge will contact you shortly to confirm your preferred date and time.
                         </p>
                       </div>
                     </form>
                   </div>
                 ) : (
                    <div className="flex flex-col items-center text-center animate-fade-in-up w-full">
                      <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-8 text-accent">
                        <Check size={40} strokeWidth={1} />
                      </div>
                      <h3 className="font-serif text-4xl text-charcoal mb-6">Request Received</h3>
                      <p className="text-charcoal-light font-light leading-relaxed mb-10 max-w-md text-sm md:text-base">
                        Thank you for choosing Éclat. Our concierge team has received your details and will be in touch shortly to finalize your bespoke experience.
                      </p>
                      <Button variant="outline" onClick={() => setIsBookingSubmitted(false)}>
                        Make Another Request
                      </Button>
                    </div>
                 )}
               </div>

             </div>
           </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary pt-24 pb-12 border-t border-gray-200">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
            <div className="max-w-sm">
              <a href="#" className="text-3xl font-serif font-bold tracking-widest text-charcoal mb-8 block">
                ÉCLAT
              </a>
              <p className="text-gray-500 font-light leading-relaxed mb-8">
                The destination for modern luxury and holistic beauty. Designed for the sophisticated individual.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="text-charcoal hover:text-accent transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
                <a href="#" className="text-charcoal hover:text-accent transition-colors"><Facebook size={20} strokeWidth={1.5} /></a>
                <a href="#" className="text-charcoal hover:text-accent transition-colors"><Twitter size={20} strokeWidth={1.5} /></a>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-24 w-full md:w-auto">
               <div>
                 <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-8 text-charcoal">Sitemap</h4>
                 <ul className="space-y-4 text-sm text-gray-500 font-light">
                   {FOOTER_LINKS.map(link => (
                     <li key={link.label}>
                       <a href={link.href} className="hover:text-charcoal hover:underline underline-offset-4 transition-all">
                        {link.label}
                       </a>
                     </li>
                   ))}
                 </ul>
               </div>
               <div>
                 <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-8 text-charcoal">Visit</h4>
                 <ul className="space-y-4 text-sm text-gray-500 font-light">
                   <li>123 Luxury Ave</li>
                   <li>Beverly Hills, CA 90210</li>
                   <li className="pt-4 block">+1 (555) 123-4567</li>
                   <li>concierge@eclat.com</li>
                 </ul>
               </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-light uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Éclat Salon.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-charcoal transition-colors">Privacy</a>
              <a href="#" className="hover:text-charcoal transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;