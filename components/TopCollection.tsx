
import React from 'react';
import { TOP_COLLECTION } from '../constants';
import { Plus } from 'lucide-react';

const TopCollection: React.FC = () => {
  return (
    <section className="py-24 px-4 md:px-12 bg-white">
      <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
        <div className="uppercase tracking-[0.3em] text-xs text-zinc-500 font-bold shrink-0">
          Top Collection
        </div>
        <div className="max-w-3xl">
          <p className="text-xl md:text-2xl leading-relaxed text-zinc-800 font-light">
            <span className="font-bold text-black">This collection is crafted to awaken tired, dull complexions with gentle, glow-enhancing formulas that hydrate, soften, and revive. From</span> radiant serums to nourishing moisturizers, each product is part of a quiet, intentional ritual — created to help you feel like your best, brightest self.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {TOP_COLLECTION.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            <div className="aspect-[4/5] bg-[#F6F6F6] rounded-3xl overflow-hidden mb-6 flex items-center justify-center relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700"
              />
              <button className="absolute bottom-4 right-4 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <Plus size={20} className="text-black" />
              </button>
            </div>
            <div>
              <h3 className="font-medium text-lg mb-1">{product.name}</h3>
              <p className="text-zinc-900 font-bold">${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopCollection;
