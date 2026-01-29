
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=2000" 
          alt="Woman with glowing skin and freckles"
          className="w-full h-full object-cover"
        />
        {/* Soft overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDFBF7]/40 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="max-w-xl">
          <span className="block text-[12px] uppercase tracking-[0.4em] font-medium text-neutral-800 mb-6 animate-fade-in">
            Dermatologist Approved Excellence
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-neutral-900 mb-8 font-light italic lg:not-italic">
            Glow Naturally, <br />
            <span className="italic">Feel Beautiful</span> <br />
            Every Day.
          </h1>
          <p className="text-neutral-700 text-lg md:text-xl leading-relaxed mb-10 font-light max-w-md">
            Unveil your radiance with our dermatologist-approved, clean, and sustainable skincare solutions. Crafted with nature's finest ingredients.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-[#E67E22] text-white px-10 py-5 text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#d35400] transition-all duration-300 flex items-center group shadow-xl shadow-orange-500/10">
              Shop Now <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={16} />
            </button>
            <button className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-800 border-b border-neutral-300 pb-1 hover:border-neutral-900 transition-all">
              Discover the ritual
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-neutral-500 mb-4">Scroll</span>
        <div className="w-[1px] h-16 bg-neutral-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-orange-400 animate-scroll-line"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
