import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products as defaultProducts } from '../data/dummyData';

const ProductCarousel = ({ title, productsData, cart = {}, updateCart }) => {
  const items = productsData || defaultProducts;
  const scrollContainerRef = React.useRef(null);

  const [showLeftBtn, setShowLeftBtn] = React.useState(false);
  const [showRightBtn, setShowRightBtn] = React.useState(true);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (el) {
      setShowLeftBtn(el.scrollLeft > 5);
      setShowRightBtn(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
    }
  };

  React.useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    const timer = setTimeout(checkScroll, 500);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
      clearTimeout(timer);
    };
  }, [items]);

  const scroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const amount = direction === 'left' ? -el.clientWidth * 0.75 : el.clientWidth * 0.75;
      el.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  const updateQuantity = (item, change) => {
    if (updateCart) {
      updateCart(item, change);
    }
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 py-6 relative group/carousel">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#1f1f1f]">{title}</h2>
        <button className="text-[#0c831f] font-semibold text-[15px] hover:text-[#0a6d19] cursor-pointer">
          see all
        </button>
      </div>

      <div className="relative">
        {/* Left Arrow Button */}
        {showLeftBtn && (
          <button 
            onClick={() => scroll('left')}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-25 bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.12)] rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft size={22} className="text-[#1f1f1f]" strokeWidth={2.5} />
          </button>
        )}

        {/* Right Arrow Button */}
        {showRightBtn && (
          <button 
            onClick={() => scroll('right')}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-25 bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 shadow-[0_4px_12px_rgba(0,0,0,0.12)] rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight size={22} className="text-[#1f1f1f]" strokeWidth={2.5} />
          </button>
        )}

        {/* Scrollable Container */}
        <div 
          ref={scrollContainerRef}
          className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth"
        >
          {items.map((item) => {
            const id = item.id || item.ID;
            const name = item.name || item.title;
            const weight = item.weight || item.unit || item.quantity;
            const price = item.price || item.SP;
            const mrp = item.mrp || item.MRP;
            const time = item.time || item.DeliveryTime;
            const image = item.image || item.src;
            const discount = item.Discount || item.Discout;
            const qty = cart[id]?.qty || 0;

            return (
              <div key={id} className="min-w-[180px] max-w-[180px] bg-white rounded-xl border border-gray-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-shadow p-3 relative flex flex-col group cursor-pointer">
                
                {/* Discount Badge */}
                {discount && (
                  <div className="absolute top-0 left-0 bg-[#2563eb] text-white text-[9px] font-extrabold px-1.5 py-1 rounded-tl-xl rounded-br-md text-center leading-none z-10">
                    <div>{discount.replace(" OFF", "")}</div>
                    <div className="text-[7px] font-medium tracking-wide mt-0.5">OFF</div>
                  </div>
                )}

                {/* Product Image */}
                <div className="h-[120px] w-full mb-3 flex items-center justify-center relative overflow-hidden">
                  <img 
                    src={image} 
                    alt={name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Delivery Time Badge */}
                <div className="bg-[#f1f5f9] text-[#666] text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 w-max mb-2">
                  <span className="text-[10px]">⏱</span> {time?.toUpperCase()}
                </div>

                {/* Product Info */}
                <div className="flex-1 flex flex-col">
                  <h3 className="text-[13px] font-medium text-gray-800 line-clamp-2 mb-1 leading-[1.3] h-[34px]">
                    {name}
                  </h3>
                  <p className="text-[12px] text-gray-500 mb-3">{weight}</p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[14px] font-semibold text-gray-800">₹{price}</span>
                      {mrp > price && (
                        <span className="text-[11px] text-gray-400 line-through">₹{mrp}</span>
                      )}
                    </div>
                    
                    {qty > 0 ? (
                      <div className="flex items-center justify-between bg-[#0c831f] text-white font-bold text-[13px] rounded-lg w-[76px] h-[32px] overflow-hidden">
                        <button 
                          onClick={(e) => { e.stopPropagation(); updateQuantity(item, -1); }}
                          className="px-2.5 h-full hover:bg-[#0a6d19] transition-colors flex items-center justify-center font-bold text-[15px]"
                        >
                          -
                        </button>
                        <span className="select-none font-bold text-white">{qty}</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); updateQuantity(item, 1); }}
                          className="px-2.5 h-full hover:bg-[#0a6d19] transition-colors flex items-center justify-center font-bold text-[15px]"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={(e) => { e.stopPropagation(); updateQuantity(item, 1); }}
                        className="bg-[#f2fcf4] border border-[#0c831f] text-[#0c831f] font-bold text-[13px] px-5 py-1.5 rounded-lg hover:bg-[#0c831f] hover:text-white transition-colors uppercase h-[32px]"
                      >
                        Add
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
