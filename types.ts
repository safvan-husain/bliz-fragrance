
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  originalPrice?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}
