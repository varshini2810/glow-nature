
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-neutral-100 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Left Links - Desktop */}
        <div className="hidden lg:flex items-center space-x-8 text-[11px] uppercase tracking-[0.2em] font-medium text-neutral-800">
          <a href="#" className="hover:text-orange-600 transition-colors">Home</a>
          <a href="#" className="hover:text-orange-600 transition-colors">About</a>
          <a href="#" className="hover:text-orange-600 transition-colors">Product</a>
          <a href="#" className="hover:text-orange-600 transition-colors">Community</a>
        </div>

        {/* Logo */}
        <div className="flex-1 flex justify-start lg:justify-center">
          <span className="font-serif text-2xl md:text-3xl tracking-widest uppercase font-light">Lumière</span>
        </div>

        {/* Right Links - Desktop */}
        <div className="hidden lg:flex items-center space-x-6">
          <div className="flex items-center space-x-6 text-[11px] uppercase tracking-[0.2em] font-medium text-neutral-800 mr-8">
            <a href="#" className="hover:text-orange-600 transition-colors">Login</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Sign Up</a>
          </div>
          <button className="text-neutral-800 hover:text-orange-600 transition-colors"><Search size={20} strokeWidth={1.5} /></button>
          <button className="text-neutral-800 hover:text-orange-600 transition-colors relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[8px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center space-x-4">
          <button className="text-neutral-800"><ShoppingBag size={20} strokeWidth={1.5} /></button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-neutral-800">
            {mobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-neutral-100 flex flex-col items-center py-8 space-y-6 text-[12px] uppercase tracking-widest font-medium">
          <a href="#" className="hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#" className="hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#" className="hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>Product</a>
          <a href="#" className="hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>Community</a>
          <hr className="w-12 border-neutral-200" />
          <a href="#" className="hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>Login</a>
          <a href="#" className="hover:text-orange-600" onClick={() => setMobileMenuOpen(false)}>Sign Up</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
