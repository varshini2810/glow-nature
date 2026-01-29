
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] rounded-full bg-orange-50/50 z-0 opacity-50"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] font-medium text-orange-400 mb-8 block">Voices of Lumière</span>
        
        <div className="space-y-16">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id} className={`${i !== 0 ? 'hidden md:block' : ''}`}>
              <blockquote className="font-serif text-3xl md:text-5xl italic text-neutral-800 leading-tight mb-8">
                "{t.quote}"
              </blockquote>
              <div className="flex flex-col items-center">
                <span className="text-[12px] uppercase tracking-widest font-bold text-neutral-900">{t.author}</span>
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 mt-1">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center space-x-2">
            {[1, 2, 3].map(i => (
                <div key={i} className={`h-1.5 w-1.5 rounded-full ${i === 1 ? 'bg-orange-400 w-8' : 'bg-neutral-200'} transition-all`}></div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
