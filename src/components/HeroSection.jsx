import React from 'react';

const HeroSection = () => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 py-4 mt-2">
      <div className="w-full rounded-2xl overflow-hidden cursor-pointer shadow-sm">
        <img 
          src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg" 
          alt="Stock up on daily essentials" 
          className="w-full h-auto object-contain"
        />
      </div>
    </section>
  );
};

export default HeroSection;
