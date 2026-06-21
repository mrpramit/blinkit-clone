import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, ChevronDown } from 'lucide-react';

const Header = ({ totalQty = 0, totalPrice = 0 }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-[0_2px_4px_rgba(0,0,0,0.04)]">
      <div className="max-w-[1280px] mx-auto px-4 h-[86px] flex items-center justify-between">
        {/* Left Section: Logo & Location */}
        <div className="flex items-center h-full">
          {/* Logo */}
          <Link to="/" className="h-full flex items-center border-r border-gray-100 pr-6 mr-6 cursor-pointer select-none no-underline">
            <div className="text-4xl font-extrabold text-[#f8cb46] tracking-tighter" style={{ fontFamily: 'Arial, sans-serif' }}>
              blinkit
            </div>
          </Link>
          
          {/* Delivery Location */}
          <div className="hidden md:flex flex-col cursor-pointer group">
            <div className="text-[18px] font-extrabold text-[#333333]">
              Delivery in 8 minutes
            </div>
            <div className="text-[13px] text-gray-500 flex items-center mt-0.5">
              <span className="truncate max-w-[200px]">B-31, Sector 4, Noida, Uttar Pradesh...</span>
              <ChevronDown size={16} className="ml-1 text-gray-800" />
            </div>
          </div>
        </div>

        {/* Middle Section: Search Bar */}
        <div className="flex-1 max-w-[700px] px-8 hidden md:block">
          <div className="relative bg-[#f8f8f8] rounded-xl flex items-center px-4 py-3.5 border border-gray-100 focus-within:border-gray-300 focus-within:bg-white focus-within:shadow-md transition-all">
            <Search size={22} className="text-gray-400 mr-3" />
            <input 
              type="text" 
              placeholder='Search "milk"' 
              className="bg-transparent w-full outline-none text-[15px] text-gray-800 placeholder-gray-500"
            />
          </div>
        </div>

        {/* Right Section: Auth & Cart */}
        <div className="flex items-center space-x-8">
          <button className="hidden lg:block text-[18px] text-gray-600 hover:text-gray-900 cursor-pointer">
            Login
          </button>
          
          {totalQty > 0 ? (
            <Link to="/cart" className="bg-[#0c831f] hover:bg-[#0a6d19] transition-colors text-white font-bold py-2 px-4 rounded-xl flex items-center gap-3 h-[52px] shadow-sm cursor-pointer no-underline">
              <ShoppingCart size={20} />
              <div className="flex flex-col items-start text-left leading-tight">
                <span className="text-[11px] font-medium opacity-90">{totalQty} {totalQty === 1 ? 'item' : 'items'}</span>
                <span className="text-[14px] font-extrabold">₹{totalPrice}</span>
              </div>
            </Link>
          ) : (
            <Link to="/cart" className="bg-gray-100 hover:bg-gray-200 border border-gray-200/60 transition-colors text-gray-700 font-bold py-2 px-4 rounded-xl flex items-center gap-3 h-[52px] cursor-pointer no-underline">
              <ShoppingCart size={20} className="text-gray-500" />
              <div className="flex flex-col items-start text-left leading-tight">
                <span className="text-[11px] font-medium text-gray-500">0 items</span>
                <span className="text-[14px] font-bold text-gray-700 mt-0.5">₹0</span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
