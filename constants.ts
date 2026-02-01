import { Scissors, Sparkles, Feather, Palette } from 'lucide-react';
import { Service, Testimonial, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#booking' },
];

export const SERVICES: Service[] = [
  {
    id: 'hair',
    title: 'Couture Styling',
    description: 'Bespoke cuts and coloring tailored to your unique bone structure and lifestyle.',
    longDescription: 'Experience a transformative session with our master stylists. We begin with a structural analysis of your features and a lifestyle consultation to design a cut and color that is uniquely yours. Using only the finest botanical-based products, we ensure your hair remains healthy, vibrant, and effortlessly manageable.',
    priceRange: 'from $120',
    duration: '60 - 90 mins',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000&auto=format&fit=crop',
    features: ['Structural Face Shape Analysis', 'Custom Color Blending', 'Botanical Scalp Treatment', 'Precision Dry Cut'],
    Icon: Scissors,
  },
  {
    id: 'facial',
    title: 'Radiance Facials',
    description: 'Rejuvenating treatments using exclusive, organic serums for timeless glowing skin.',
    longDescription: 'Our signature Radiance Facial is a multi-step journey to skin enlightenment. Utilizing rare orchid extracts and micro-current technology, we stimulate collagen production and deep cellular repair. This treatment is designed not just to cleanse, but to lift, firm, and impart an ethereal glow that lasts for weeks.',
    priceRange: 'from $150',
    duration: '60 mins',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop',
    features: ['Double Cleanse Ritual', 'Diamond Microdermabrasion', 'LED Light Therapy', 'Lymphatic Drainage Massage'],
    Icon: Sparkles,
  },
  {
    id: 'nails',
    title: 'Artisan Manicure',
    description: 'Meticulous nail care and artistry using premium, non-toxic polishes.',
    longDescription: 'More than a manicure, this is a hand restoration ceremony. We shape and buff natural nails to perfection, treat cuticles with vitamin-rich oils, and offer a selection of 5-free, high-gloss polishes. Includes a warm paraffin dip to soften the skin and soothe tired hands.',
    priceRange: 'from $60',
    duration: '45 mins',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1000&auto=format&fit=crop',
    features: ['Organic Sugar Scrub', 'Warm Paraffin Dip', 'Non-toxic Gel Options', 'Reflexology Hand Massage'],
    Icon: Palette,
  },
  {
    id: 'massage',
    title: 'Holistic Therapy',
    description: 'Deep tissue and aromatherapy massages designed to restore balance and calm.',
    longDescription: 'Escape the noise of the world in our sound-proofed therapy suites. Our holistic massage combines Swedish techniques with deep tissue work and custom-blended aromatherapy oils. We focus on releasing tension patterns held deep within the body, restoring physical alignment and mental clarity.',
    priceRange: 'from $180',
    duration: '60 - 120 mins',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop',
    features: ['Custom Aromatherapy Blend', 'Hot Stone Integration', 'Deep Tissue Release', 'Post-Treatment Herbal Tea'],
    Icon: Feather,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "An oasis of calm in the city. The attention to detail is simply unmatched.",
    author: "Elena R.",
    location: "New York"
  },
  {
    id: '2',
    quote: "I have never felt more taken care of. Éclat redefines what luxury service means.",
    author: "Sarah J.",
    location: "London"
  },
  {
    id: '3',
    quote: "Minimalist perfection. My hair has never looked this healthy and vibrant.",
    author: "Miriam K.",
    location: "Paris"
  }
];

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800&auto=format&fit=crop",
    alt: "Stylist working",
    span: "row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=800&auto=format&fit=crop",
    alt: "Interior Detail",
    span: "row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop",
    alt: "Premium Tools",
    span: "row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop",
    alt: "Luxury Products",
    span: "row-span-1"
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
    alt: "Spa Treatment",
    span: "row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=800&auto=format&fit=crop",
    alt: "Manicure",
    span: "row-span-1"
  }
];