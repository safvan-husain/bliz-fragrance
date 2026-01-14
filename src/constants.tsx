
import { Product, Testimonial } from './types';

export const NAV_LINKS = [
  { label: 'Product', href: '#' },
  { label: 'Our Story', href: '#' },
  { label: 'News and Event', href: '#' },
];

export const TOP_COLLECTION: Product[] = [
  { id: '1', name: 'Coco NOIR Parfume', price: 123, image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400', category: 'Perfume' },
  { id: '2', name: 'Purifying Cleanser', price: 123, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400', category: 'Face Care' },
  { id: '3', name: 'Coco Noir Hair Mist', price: 123, image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400', category: 'Hair Care' },
  { id: '4', name: 'Body Lotion', price: 123, image: 'https://images.unsplash.com/photo-1556228578-8d89e6ad263d?auto=format&fit=crop&q=80&w=400', category: 'Body Care' },
];

export const ALL_PRODUCTS: Product[] = [
  { id: '5', name: 'Parfum Spray 50ml', price: 123, image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=400', category: 'Perfume' },
  { id: '6', name: 'Purifying Cleanser', price: 123, image: 'https://images.unsplash.com/photo-1598440441813-90d2380536f9?auto=format&fit=crop&q=80&w=400', category: 'Face Care' },
  { id: '7', name: 'Coco Noir Hair Mist', price: 123, image: 'https://images.unsplash.com/photo-1563170351-be82bc888bb4?auto=format&fit=crop&q=80&w=400', category: 'Hair Care' },
  { id: '8', name: 'Parfum Spray 100ml', price: 123, image: 'https://images.unsplash.com/photo-1583467875263-d50dee373707?auto=format&fit=crop&q=80&w=400', category: 'Perfume' },
  { id: '9', name: 'Purifying Cleanser', price: 123, image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=400', category: 'Face Care' },
  { id: '10', name: 'Coco Noir Hair Mist', price: 123, image: 'https://images.unsplash.com/photo-1547881338-646748ea53d2?auto=format&fit=crop&q=80&w=400', category: 'Hair Care' },
  { id: '11', name: 'Body Lotion', price: 123, image: 'https://images.unsplash.com/photo-1556227702-d1e4e7b5c232?auto=format&fit=crop&q=80&w=400', category: 'Body Care' },
  { id: '12', name: 'Coco NOIR Perfume', price: 123, image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=400', category: 'Perfume' },
];

export const TESTIMONIAL: Testimonial = {
  id: 't1',
  name: 'Anne Oliva',
  role: 'Hair Master Designer',
  content: 'Coco Noir Eau de Parfum is the ultimate expression of feminine power. With radiant grapefruit and bergamot, sensual rose and jasmine, and an unforgettable base of patchouli and frankincense—this is a perfume that lingers long after you’ve left the room. Encased in a sleek black bottle, it’s more than a fragrance—it’s a signature.',
};
