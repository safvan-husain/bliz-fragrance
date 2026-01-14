
import React from 'react';
import { ArrowRight } from 'lucide-react';

const BrandStory: React.FC = () => {
  return (
    <section className="py-24 bg-noir px-4 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 text-white">
        
        {/* Left: Floating Bottle */}
        <div className="relative w-full md:w-1/3">
          <div className="aspect-square bg-white/5 rounded-[40px] flex items-center justify-center p-8 backdrop-blur-sm">
            <img 
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400" 
              alt="Perfume Bottle" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Middle: Text Content */}
        <div className="w-full md:w-1/3 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
            A Fragrance Born <br /> of Passion
          </h2>
          <p className="text-zinc-400 font-light mb-8 leading-relaxed max-w-sm">
            Inspired by the elegance of night, Coco Noir is a tribute to the bold, sensual woman — mysterious, magnetic, and unforgettable.
          </p>
          <button className="flex items-center space-x-3 border border-white/30 rounded-full px-8 py-3 hover:bg-white hover:text-black transition-all mx-auto md:mx-0 group">
            <span className="uppercase tracking-[0.2em] text-xs font-bold">Buy Now</span>
            <div className="bg-zinc-800 p-1 rounded-full group-hover:bg-zinc-200">
              <ArrowRight size={14} />
            </div>
          </button>
        </div>

        {/* Right: Model Image */}
        <div className="w-full md:w-1/4">
          <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1512496011220-425109c32b1f?auto=format&fit=crop&q=80&w=600" 
              alt="Model" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default BrandStory;
