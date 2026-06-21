import React from 'react';
import { categories } from '../data/dummyData';

const CategoryGrid = () => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 py-4">
      <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-x-4 gap-y-8">
        {categories.map((category) => (
          <div key={category.id} className="flex flex-col items-center cursor-pointer group text-center">
            <div className="w-full rounded-2xl overflow-hidden group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-all">
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-auto object-contain group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
