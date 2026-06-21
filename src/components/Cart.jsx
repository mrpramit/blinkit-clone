import React from 'react';
import { X, ShoppingBag } from 'lucide-react';

const Cart = ({ isOpen, onClose, cart, updateCart }) => {
  if (!isOpen) return null;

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
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Cart Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#f4f6fb] flex flex-col shadow-2xl relative transform transition-transform duration-300 ease-out translate-x-0">
          
          {/* Drawer Header */}
          <div className="bg-white px-4 py-5 border-b border-gray-100 flex items-center justify-between shadow-xs">
            <div className="flex items-center space-x-2">
              <h2 className="text-[18px] font-extrabold text-gray-900">My Cart</h2>
              <span className="text-sm text-gray-500 font-medium">({totalQty} {totalQty === 1 ? 'item' : 'items'})</span>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-full hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
            {cartItems.length > 0 ? (
              <>
                {/* Delivery message banner */}
                {itemTotal > 200 ? (
                  <div className="bg-[#f0fdf4] border border-[#bbf7d0] text-[#16a34a] rounded-xl px-4 py-3 text-xs font-semibold flex items-center space-x-2">
                    <span>🎉</span>
                    <span>Congrats! You get free delivery on this order.</span>
                  </div>
                ) : (
                  <div className="bg-[#fffbeb] border border-[#fef3c7] text-[#d97706] rounded-xl px-4 py-3 text-xs font-semibold flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <span>🚚</span>
                      <span>Shop for ₹{200 - itemTotal} more to get free delivery</span>
                    </span>
                    <button onClick={onClose} className="text-[#0c831f] hover:underline font-bold cursor-pointer">Add items</button>
                  </div>
                )}

                {/* Items List */}
                <div className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden divide-y divide-gray-100">
                  {cartItems.map((entry) => {
                    const { item, qty } = entry;
                    const id = item.id || item.ID;
                    const name = item.name || item.title;
                    const image = item.image || item.src;
                    const price = item.price || item.SP;
                    const mrp = item.mrp || item.MRP;
                    const weight = item.weight || item.unit || item.quantity;

                    return (
                      <div key={id} className="p-4 flex items-center space-x-4">
                        <img 
                          src={image} 
                          alt={name} 
                          className="w-14 h-14 object-contain border border-gray-100 rounded-lg p-1"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[13px] font-semibold text-gray-800 truncate">{name}</h4>
                          <p className="text-[11px] text-gray-400 mt-0.5">{weight}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <span className="text-[14px] font-extrabold text-gray-900">₹{price}</span>
                            {mrp > price && (
                              <span className="text-[11px] text-gray-400 line-through">₹{mrp}</span>
                            )}
                          </div>
                        </div>

                        {/* Quantity controls */}
                        <div className="flex items-center justify-between bg-[#0c831f] text-white font-bold text-[12px] rounded-lg w-[68px] h-[28px] overflow-hidden shadow-xs">
                          <button 
                            onClick={() => updateCart(item, -1)}
                            className="px-2 h-full hover:bg-[#0a6d19] transition-colors flex items-center justify-center font-bold text-[14px] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="select-none">{qty}</span>
                          <button 
                            onClick={() => updateCart(item, 1)}
                            className="px-2 h-full hover:bg-[#0a6d19] transition-colors flex items-center justify-center font-bold text-[14px] cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bill Details card */}
                <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-4">
                  <h3 className="text-[14px] font-extrabold text-gray-900 mb-3">Bill Details</h3>
                  <div className="space-y-2 text-xs text-gray-500">
                    <div className="flex justify-between">
                      <span>Item Total</span>
                      <span className="text-gray-800 font-semibold">₹{itemTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Charge</span>
                      <span className="text-gray-800 font-semibold">{deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Handling Charge</span>
                      <span className="text-gray-800 font-semibold">₹{handlingCharge}</span>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 my-3 pt-3 flex justify-between text-sm font-extrabold text-gray-900">
                    <span>Grand Total</span>
                    <span>₹{grandTotal}</span>
                  </div>
                </div>

                {/* Safety banner */}
                <div className="bg-white rounded-xl p-3 border border-gray-100 flex items-center space-x-3 text-[11px] text-gray-500 leading-tight">
                  <span className="text-lg">🛡️</span>
                  <div>
                    <h5 className="font-bold text-gray-800 mb-0.5">100% Safe Delivery Guarantee</h5>
                    <p>Our delivery partners follow strict safety protocols.</p>
                  </div>
                </div>
              </>
            ) : (
              // Empty State
              <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-md mb-6">
                  <ShoppingBag size={48} className="text-[#0c831f]" />
                </div>
                <h3 className="text-[16px] font-extrabold text-gray-900 mb-2">You don't have any items in your cart</h3>
                <p className="text-xs text-gray-500 max-w-[240px] mb-8">Your favorite items are just a click away. Start adding them to your cart!</p>
                <button 
                  onClick={onClose}
                  className="bg-[#0c831f] hover:bg-[#0a6d19] transition-colors text-white font-bold text-sm py-3.5 px-8 rounded-xl shadow-md cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer: Proceed to Checkout */}
          {cartItems.length > 0 && (
            <div className="bg-white border-t border-gray-100 p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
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
          )}

        </div>
      </div>
    </div>
  );
};

export default Cart;
