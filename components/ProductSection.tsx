
import React from 'react';
import { Product } from '../types';
import { Heart, Plus } from 'lucide-react';

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-6">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-[9px] uppercase tracking-widest px-3 py-1.5 font-bold">
            {product.tag}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
           <button className="bg-white text-neutral-900 p-3 shadow-lg hover:bg-orange-600 hover:text-white transition-colors">
              <Plus size={20} strokeWidth={1.5} />
           </button>
        </div>
        <button className="absolute top-4 right-4 text-neutral-400 hover:text-orange-500 transition-colors">
          <Heart size={20} strokeWidth={1.5} />
        </button>
      </div>
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-2 font-medium">
          {product.category}
        </p>
        <h3 className="font-serif text-xl text-neutral-900 mb-2 group-hover:text-orange-800 transition-colors">
          {product.name}
        </h3>
        <p className="text-neutral-800 font-medium">${product.price}.00</p>
      </div>
    </div>
  );
};

const ProductSection: React.FC<ProductSectionProps> = ({ title, subtitle, products }) => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-neutral-900 mb-4 font-light">
              {title}
            </h2>
            <div className="h-[2px] w-24 bg-orange-200"></div>
          </div>
          {subtitle && (
            <p className="max-w-md text-neutral-600 font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-800 border border-neutral-200 px-12 py-4 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all">
            View All Essentials
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
