
import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Advanced Vitamin C Serum',
    category: 'Clinical & Science Based',
    price: 85,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    tag: 'Bestseller'
  },
  {
    id: '2',
    name: 'Hyaluronic Hydrating Mist',
    category: 'Hydration Boost',
    price: 42,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800',
    tag: 'New Arrival'
  },
  {
    id: '3',
    name: 'Retinol Renewal Night Cream',
    category: 'Anti-Aging',
    price: 110,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=800',
    tag: 'Clinical'
  },
  {
    id: '4',
    name: 'Ceramide Barrier Balm',
    category: 'Clinical & Science Based',
    price: 65,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
    tag: 'Limited Edition'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "Lumière hasn't just changed my skin; it has changed how I feel every morning. The textures are ethereal and the results are undeniable.",
    author: "Elena Rossi",
    role: "Beauty Editor"
  },
  {
    id: 't2',
    quote: "Finally, a brand that combines high-performance clinical science with a soul of pure sustainability. My skin has never looked more radiant.",
    author: "Sarah Jenkins",
    role: "Dermatologist"
  }
];
