import React from 'react';

const SubHeroBanners = () => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 py-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Pharmacy Banner */}
        <div className="w-full rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
          <img 
            src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg" 
            alt="Pharmacy at your doorstep" 
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Pet Care Banner */}
        <div className="w-full rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
          <img 
            src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/pet_crystal_WEB-1.png" 
            alt="Pet care supplies at your door" 
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Baby Care Banner */}
        <div className="w-full rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
          <img 
            src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/baby_crystal_WEB-1.png" 
            alt="No time for a diaper run" 
            className="w-full h-auto object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default SubHeroBanners;
