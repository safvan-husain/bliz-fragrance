
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TopCollection from './components/TopCollection';
import BrandStory from './components/BrandStory';
import ProductGrid from './components/ProductGrid';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-black selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        
        <TopCollection />
        
        <BrandStory />
        
        <ProductGrid />
        
        {/* Promotional Banner (implied by image transition) */}
        <section className="relative h-[400px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=1600" 
            alt="Promotion" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-4xl md:text-6xl font-serif mb-4">Timeless Luxury</h2>
              <button className="bg-white text-black px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                Discover More
              </button>
            </div>
          </div>
        </section>

        <Testimonials />
      </main>

      <Footer />

      {/* Styles for simple animations */}
      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.3s ease-out forwards;
        }
        @keyframes pulseSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-pulse-slow {
          animation: pulseSlow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
