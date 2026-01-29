
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductSection from './components/ProductSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { PRODUCTS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        {/* HERO SECTION */}
        <Hero />

        {/* FEATURES / VALUE PROP */}
        <Features />

        {/* CLINICAL & SCIENCE BASED SECTION */}
        <ProductSection 
          title="Clinical & Science Based" 
          subtitle="Formulated by leading experts using biocompatible ingredients that mimic your skin's natural structure for maximum efficacy."
          products={PRODUCTS.filter(p => p.category === 'Clinical & Science Based')}
        />

        {/* LIFESTYLE EDITORIAL SECTION */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-square">
                <img 
                  src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1200" 
                  alt="Healthy glowing skin texture"
                  className="w-full h-full object-cover grayscale-[20%]"
                />
                <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-neutral-200 z-0 hidden md:block"></div>
              </div>
              <div className="lg:pl-12">
                <span className="text-[11px] uppercase tracking-[0.4em] font-medium text-orange-400 mb-6 block">Our Philosophy</span>
                <h2 className="font-serif text-4xl md:text-6xl text-neutral-900 mb-8 font-light leading-tight">
                  Beauty as an <br /><span className="italic underline underline-offset-8 decoration-1 decoration-orange-200">Expression of Wellness</span>
                </h2>
                <p className="text-neutral-600 font-light text-lg leading-relaxed mb-10">
                  We believe that skincare is a ritual of self-love. Our formulas don't just sit on the surface; they penetrate deep to nourish, heal, and reveal your skin's inherent luminosity. No fillers, no toxins—just pure, high-performance nature.
                </p>
                <div className="grid grid-cols-2 gap-8 mb-10">
                  <div>
                    <span className="font-serif text-3xl text-neutral-900">98%</span>
                    <p className="text-[10px] uppercase tracking-widest text-neutral-500 mt-2">Natural Origins</p>
                  </div>
                  <div>
                    <span className="font-serif text-3xl text-neutral-900">100+</span>
                    <p className="text-[10px] uppercase tracking-widest text-neutral-500 mt-2">Dermatologists Approve</p>
                  </div>
                </div>
                <button className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-800 border-b border-neutral-300 pb-1 hover:border-orange-500 transition-all">
                  Read our full sustainability report
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* HYDRATION BOOST SECTION */}
        <ProductSection 
          title="Hydration Boost" 
          subtitle="Quench your skin's thirst with our moisture-locking botanicals and medical-grade hyaluronic acids."
          products={PRODUCTS.filter(p => p.category === 'Hydration Boost' || p.category === 'Anti-Aging')}
        />

        {/* TESTIMONIAL OVERLAY SECTION */}
        <Testimonials />

        {/* PROMOTION / NEWSLETTER STRIP */}
        <section className="bg-neutral-900 py-16 text-white text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h3 className="font-serif text-3xl md:text-4xl italic mb-4">Start your journey to luminous skin.</h3>
            <p className="text-neutral-400 text-sm tracking-widest uppercase mb-8">Enjoy 15% off your first order with code: LUMI15</p>
            <button className="bg-orange-500 text-white px-10 py-4 text-[11px] uppercase tracking-widest font-bold hover:bg-orange-600 transition-all">
              Shop the collection
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
