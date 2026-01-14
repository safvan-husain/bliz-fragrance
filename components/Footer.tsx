
import React from 'react';
import { ArrowRight, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-olive-footer text-white pt-32 pb-12 px-4 md:px-12 relative overflow-hidden">
      
      {/* Background with Drama */}
      <div className="absolute bottom-0 left-0 w-full md:w-1/2 h-[500px] opacity-20 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1512496011220-425109c32b1f?auto=format&fit=crop&q=80&w=600" 
          alt="Atmospheric background" 
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          
          <div className="w-full md:w-1/2">
             <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm">
                <div className="flex flex-col space-y-3">
                   <a href="#" className="hover:text-zinc-300 transition-colors">Home</a>
                   <a href="#" className="hover:text-zinc-300 transition-colors">Product</a>
                   <a href="#" className="hover:text-zinc-300 transition-colors">Our Story</a>
                   <a href="#" className="hover:text-zinc-300 transition-colors">News & Event</a>
                   <a href="#" className="hover:text-zinc-300 transition-colors">FAQ</a>
                </div>
                <div className="flex flex-col space-y-3">
                   <a href="#" className="hover:text-zinc-300 transition-colors">Beauty Treatments</a>
                   <a href="#" className="hover:text-zinc-300 transition-colors">Product</a>
                   <a href="#" className="hover:text-zinc-300 transition-colors">About us</a>
                </div>
             </div>
          </div>

          {/* Newsletter Box */}
          <div className="w-full md:w-[400px] bg-white text-black p-10 rounded-3xl shadow-2xl translate-y-16">
            <h3 className="text-3xl font-serif text-center mb-4">Keep up <br /> with the latest</h3>
            <p className="text-zinc-500 text-[10px] text-center mb-8 uppercase tracking-[0.2em]">
              Join our newsletter to stay up to date on features and releases.
            </p>
            
            <div className="space-y-6">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-zinc-50 border-none rounded-xl px-4 py-4 text-sm focus:ring-1 focus:ring-zinc-400 outline-none"
              />
              <button className="w-full bg-black text-white rounded-full py-4 flex items-center justify-center space-x-3 group">
                <span className="uppercase text-xs tracking-[0.2em] font-bold">Subscribe News Letter</span>
                <div className="bg-zinc-700 p-1 rounded-full group-hover:bg-zinc-500 transition-colors">
                  <ArrowRight size={14} />
                </div>
              </button>
            </div>

            <p className="mt-6 text-[10px] text-zinc-400 text-center uppercase tracking-widest">
              By subscribing you agree to our <a href="#" className="underline">Privacy Policy</a>
            </p>
          </div>
        </div>

        <div className="mt-40 border-t border-white/10 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-5xl font-bold tracking-tighter">COCO</div>
            
            <div className="flex space-x-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>

            <div className="text-[10px] uppercase tracking-[0.2em] opacity-60 flex space-x-6">
               <span>© Copyright 2025. All Rights Reserved.</span>
               <a href="#" className="hover:underline">Privacy & Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
