import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

const CartPage = ({ cart, updateCart }) => {
  const cartItems = Object.values(cart);
  const totalQty = cartItems.reduce((sum, entry) => sum + entry.qty, 0);
  const itemTotal = cartItems.reduce((sum, entry) => {
    const price = entry.item.price || entry.item.SP || 0;
    return sum + (entry.qty * price);
  }, 0);

  // Delivery charge is ₹15, free above ₹200
  const deliveryCharge = itemTotal > 200 ? 0 : (itemTotal > 0 ? 15 : 0);
  const handlingCharge = itemTotal > 0 ? 4 : 0;
  const grandTotal = itemTotal + deliveryCharge + handlingCharge;

  return (
    <div className="max-w-[1280px] mx-auto px-4 py-10 min-h-[60vh]">
      {/* Back button */}
      <Link to="/" className="inline-flex items-center text-[#0c831f] hover:underline font-bold text-sm mb-6 gap-2">
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      <h1 className="text-3xl font-black text-gray-900 mb-8">My Cart ({totalQty} {totalQty === 1 ? 'item' : 'items'})</h1>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Cart items */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Delivery message banner */}
            {itemTotal > 200 ? (
              <div className="bg-[#f0fdf4] border border-[#bbf7d0] text-[#16a34a] rounded-2xl px-6 py-4 text-sm font-semibold flex items-center space-x-2 shadow-xs">
                <span className="text-lg">🎉</span>
                <span>Congrats! You get free delivery on this order.</span>
              </div>
            ) : (
              <div className="bg-[#fffbeb] border border-[#fef3c7] text-[#d97706] rounded-2xl px-6 py-4 text-sm font-semibold flex items-center justify-between shadow-xs">
                <span className="flex items-center space-x-2">
                  <span className="text-lg">🚚</span>
                  <span>Shop for ₹{200 - itemTotal} more to get free delivery</span>
                </span>
                <Link to="/" className="text-[#0c831f] hover:underline font-bold">Add items</Link>
              </div>
            )}

            {/* List of items */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
              {cartItems.map((entry) => {
                const { item, qty } = entry;
                const id = item.id || item.ID;
                const name = item.name || item.title;
                const image = item.image || item.src;
                const price = item.price || item.SP;
                const mrp = item.mrp || item.MRP;
                const weight = item.weight || item.unit || item.quantity;

                return (
                  <div key={id} className="p-6 flex items-center space-x-6">
                    <img 
                      src={image} 
                      alt={name} 
                      className="w-20 h-20 object-contain border border-gray-100 rounded-xl p-2 bg-[#f9f9f9]"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[16px] font-bold text-gray-800 leading-snug">{name}</h3>
                      <p className="text-[13px] text-gray-400 mt-1">{weight}</p>
                      
                      <div className="flex items-center space-x-3 mt-3">
                        <span className="text-[18px] font-black text-gray-900">₹{price}</span>
                        {mrp > price && (
                          <span className="text-[13px] text-gray-400 line-through">₹{mrp}</span>
                        )}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-between bg-[#0c831f] text-white font-bold text-[14px] rounded-xl w-[90px] h-[38px] overflow-hidden shadow-md">
                      <button 
                        onClick={() => updateCart(item, -1)}
                        className="px-3.5 h-full hover:bg-[#0a6d19] transition-colors flex items-center justify-center font-bold text-[16px] cursor-pointer"
                      >
                        -
                      </button>
                      <span className="select-none">{qty}</span>
                      <button 
                        onClick={() => updateCart(item, 1)}
                        className="px-3.5 h-full hover:bg-[#0a6d19] transition-colors flex items-center justify-center font-bold text-[16px] cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Safety Guarantee banner */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 flex items-center space-x-4 text-xs text-gray-500 shadow-sm">
              <span className="text-2xl">🛡️</span>
              <div>
                <h5 className="font-bold text-gray-800 mb-0.5">100% Safe and Hygienic Delivery Guarantee</h5>
                <p>All orders are packed sanitarily and shipped with contactless delivery protocols.</p>
              </div>
            </div>

          </div>

          {/* Right Column: Checkout Billing & Proceed */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Bill Details */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-[16px] font-bold text-gray-900 mb-4 border-b border-gray-50 pb-3">Bill Details</h3>
              <div className="space-y-3 text-[13px] text-gray-500">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span className="text-gray-800 font-semibold">₹{itemTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Partner Fee</span>
                  <span className="text-gray-800 font-semibold">{deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Govt. Taxes & Handling Charges</span>
                  <span className="text-gray-800 font-semibold">₹{handlingCharge}</span>
                </div>
              </div>
              <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between text-[16px] font-black text-gray-900">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            {/* Proceed to checkout button */}
            <button className="w-full bg-[#0c831f] hover:bg-[#0a6d19] transition-all text-white font-extrabold text-sm py-4 px-6 rounded-xl flex items-center justify-between shadow-md cursor-pointer group active:scale-[0.98]">
              <div className="flex flex-col items-start leading-none text-left">
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-90">Total Payable</span>
                <span className="text-[16px] font-black mt-1">₹{grandTotal}</span>
              </div>
              <span className="flex items-center gap-1 font-extrabold uppercase tracking-wide">
                Proceed to Pay
                <span className="group-hover:translate-x-1 transition-transform duration-200 text-[16px]">→</span>
              </span>
            </button>

          </div>
        </div>
      ) : (
        // Empty Cart view
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white rounded-3xl border border-gray-100 shadow-sm max-w-2xl mx-auto">
          <div className="w-28 h-28 bg-[#f4f6fb] rounded-full flex items-center justify-center shadow-inner mb-6">
            <ShoppingBag size={56} className="text-[#0c831f]" />
          </div>
          <h2 className="text-[20px] font-extrabold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-sm text-gray-500 max-w-sm mb-8">Looks like you haven't added anything to your cart yet. Go back to browse products.</p>
          <Link 
            to="/"
            className="bg-[#0c831f] hover:bg-[#0a6d19] transition-colors text-white font-extrabold text-sm py-4 px-10 rounded-xl shadow-md cursor-pointer inline-block"
          >
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartPage;
