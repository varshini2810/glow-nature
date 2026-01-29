
import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          <div className="col-span-1 lg:col-span-1">
            <span className="font-serif text-2xl tracking-widest uppercase mb-8 block">Lumière</span>
            <p className="text-neutral-500 text-sm leading-relaxed mb-8 max-w-xs">
              Exceptional skincare rituals designed for the modern woman who values efficacy and elegance in equal measure.
            </p>
            <div className="flex space-x-6 text-neutral-400">
              <a href="#" className="hover:text-orange-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-orange-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-orange-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h5 className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-900 mb-8">Shop</h5>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Serum Collection</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Hydrating Mists</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Moisturizers</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Bundles & Gifts</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-900 mb-8">Journal</h5>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-neutral-900 transition-colors">The Science of Skin</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Morning Rituals</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Sustainability Report</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Ingredient Glossary</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-900 mb-8">Subscribe</h5>
            <p className="text-neutral-500 text-sm mb-6">Join our community for exclusive access and beauty insights.</p>
            <div className="flex border-b border-neutral-300 pb-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-none outline-none text-[10px] w-full uppercase tracking-widest placeholder:text-neutral-400"
              />
              <button className="text-neutral-800 hover:text-orange-500">
                <Mail size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-neutral-50 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium">
          <p>© 2024 LUMIÈRE SKINCARE. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-neutral-900">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-900">Terms of Service</a>
            <a href="#" className="hover:text-neutral-900">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
