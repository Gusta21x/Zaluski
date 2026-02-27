import { LucideIcon } from 'lucide-react';

export interface Service {
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  text: string;
  author: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
