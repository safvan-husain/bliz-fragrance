
import React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-noir text-white flex flex-col justify-center px-4 md:px-12 pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full">
        <img 
          src="https://images.unsplash.com/photo-1541108564883-bde605797650?auto=format&fit=crop&q=80&w=1200" 
          alt="Hands holding perfume" 
          className="w-full h-full object-cover opacity-60 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-[1.1]">
          Wrap Yourself <br /> in Noir Elegance
        </h1>
        <p className="text-zinc-400 text-lg md:text-xl max-w-md font-light leading-relaxed mb-10">
          A seductive blend of grapefruit, rose, oud, and amber—designed to evoke night-time allure and timeless elegance.
        </p>

        <button className="flex items-center space-x-3 border border-white/30 rounded-full px-8 py-4 hover:bg-white hover:text-black transition-all group">
          <span className="uppercase tracking-[0.2em] text-sm font-medium">View Our Collections</span>
          <div className="bg-zinc-800 p-1 rounded-full group-hover:bg-zinc-200">
            <ArrowRight size={16} />
          </div>
        </button>

        {/* Floating Product Card */}
        <div className="mt-20 p-4 glass rounded-2xl flex items-center space-x-6 w-fit animate-pulse-slow">
          <div className="w-16 h-20 bg-zinc-900 rounded-lg overflow-hidden">
            <img src="https://images.unsplash.com/photo-1583467875263-d50dee373707?auto=format&fit=crop&q=80&w=200" alt="COCO NOIR" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="font-bold tracking-widest text-sm mb-1 uppercase">COCO NOIR</h4>
            <p className="text-[10px] text-zinc-500 mb-2 uppercase">Fragrance Collection</p>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg">$89</span>
              <span className="text-zinc-500 text-xs line-through">$100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Nav */}
      <div className="absolute bottom-12 left-4 md:left-12 flex items-center space-x-8">
        <div className="flex items-center space-x-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-1 rounded-full transition-all ${i === 1 ? 'w-12 bg-white' : 'w-4 bg-zinc-700'}`}></div>
          ))}
        </div>
        <div className="flex items-center space-x-4">
          <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
            <ChevronLeft size={20} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-zinc-200 transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
