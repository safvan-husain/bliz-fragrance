
import React from 'react';
import { TESTIMONIAL } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-[#020D0A] text-white relative overflow-hidden">
      {/* Abstract Background pattern */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" className="w-full h-full scale-150">
          <path d="M1000 0Q1000 1000 0 1000" stroke="white" fill="transparent" strokeWidth="2" />
          <path d="M1000 200Q800 1000 0 1000" stroke="white" fill="transparent" strokeWidth="1" />
          <path d="M800 0Q1000 800 200 1000" stroke="white" fill="transparent" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-10">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="uppercase tracking-[0.3em] text-[10px] text-zinc-500 mb-4 block">Client Feedback</span>
            <h2 className="text-4xl md:text-5xl font-serif">What our client <br /> says about us</h2>
          </div>
          <div className="flex space-x-4">
            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <ChevronLeft size={24} />
            </button>
            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="md:w-1/4">
            <h4 className="text-2xl font-serif mb-1">{TESTIMONIAL.name}</h4>
            <p className="text-xs text-zinc-500 italic uppercase tracking-widest">{TESTIMONIAL.role}</p>
          </div>
          <div className="md:w-3/4">
            <blockquote className="text-xl md:text-2xl font-light text-zinc-300 leading-relaxed italic">
              "{TESTIMONIAL.content}"
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
