import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  priceRange: string;
  Icon: LucideIcon;
  // New fields for detailed view
  longDescription: string;
  image: string;
  duration: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
}

export interface NavLink {
  label: string;
  href: string;
}