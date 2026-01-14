
import React from 'react';
import { ALL_PRODUCTS } from '../constants';
import { Plus, Minus } from 'lucide-react';

const CATEGORIES = ['All', 'Face Care', 'Body Care', 'Hair Care', 'Perfume'];

const ProductGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState('All');

  return (
    <section className="py-24 px-4 md:px-12 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Product</h2>
        <p className="text-zinc-500 max-w-xl mx-auto text-sm leading-relaxed">
          Coco is part of the iconic Coco fragrance line — launched in 2012. It captures the darker, more sensual side of Chanel's legend.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 mb-16 border-b border-zinc-100 pb-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-sm uppercase tracking-widest pb-4 relative transition-colors ${
              activeCategory === cat ? 'text-black font-bold' : 'text-zinc-400 hover:text-zinc-600'
            }`}
          >
            {cat}
            {activeCategory === cat && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"></div>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
        {ALL_PRODUCTS.map((product) => (
          <div key={product.id} className="group">
            <div className="aspect-[4/5] bg-[#F9F9F9] rounded-2xl overflow-hidden mb-6 relative flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 right-4 flex items-center space-x-2">
                 {/* In the design, some have minus, some plus - simulating interactions */}
                 <button className="w-8 h-8 bg-zinc-200/50 rounded-full flex items-center justify-center hover:bg-white hover:shadow-md transition-all">
                  <Minus size={14} />
                 </button>
                 <button className="w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-zinc-100 transition-all">
                  <Plus size={14} />
                 </button>
              </div>
            </div>
            <h3 className="text-sm font-medium text-zinc-600 mb-1">{product.name}</h3>
            <p className="font-bold text-lg">${product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
