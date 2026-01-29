
import React from 'react';
import { ShieldCheck, Droplets, Leaf, FlaskConical } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    { icon: <ShieldCheck size={32} strokeWidth={1} />, title: "Dermatologist Approved", desc: "Rigorous testing protocols for all skin types." },
    { icon: <Droplets size={32} strokeWidth={1} />, title: "Deep Hydration", desc: "Innovative moisture-lock technology for 24h glow." },
    { icon: <FlaskConical size={32} strokeWidth={1} />, title: "Clinical Results", desc: "Scientifically proven formulas that actually work." },
    { icon: <Leaf size={32} strokeWidth={1} />, title: "100% Sustainable", desc: "Earth-first ingredients and recyclable glass packaging." }
  ];

  return (
    <section className="py-24 border-y border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="text-orange-400 mb-6">{item.icon}</div>
              <h4 className="font-serif text-2xl text-neutral-900 mb-3">{item.title}</h4>
              <p className="text-sm text-neutral-500 font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
