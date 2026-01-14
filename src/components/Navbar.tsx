
import React from 'react';
import { NAV_LINKS } from '../constants';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 text-white py-6 px-4 md:px-12 flex items-center justify-between">
      <div className="text-2xl font-bold tracking-tighter">coco</div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest font-light opacity-80">
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} className="hover:opacity-100 transition-opacity">
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-4">
          <button className="p-1 hover:text-gray-300 transition-colors">
            <Search size={20} />
          </button>
          <button className="p-1 hover:text-gray-300 transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">0</span>
          </button>
        </div>
        
        <button className="hidden md:block bg-white text-black px-6 py-2 rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors">
          Login
        </button>

        <button 
          className="md:hidden p-1"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-noir border-t border-white/10 p-6 flex flex-col space-y-4 md:hidden animate-fade-in-down">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="text-lg opacity-80 uppercase tracking-widest">
              {link.label}
            </a>
          ))}
          <button className="bg-white text-black px-6 py-3 rounded-full text-center font-medium">
            Login
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
