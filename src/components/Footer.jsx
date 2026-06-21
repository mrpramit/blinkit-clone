import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-[1280px] mx-auto px-4">
        {/* Top Grid: Useful Links & Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-gray-100">
          
          {/* Useful Links */}
          <div className="lg:col-span-5">
            <h4 className="font-semibold text-gray-900 mb-6 text-[15px]">Useful Links</h4>
            <div className="grid grid-cols-3 gap-4 text-[13px] leading-[2.0] text-gray-500">
              <div className="flex flex-col">
                <a href="#" className="hover:text-gray-800 transition-colors">Blog</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Privacy</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Terms</a>
                <a href="#" className="hover:text-gray-800 transition-colors">FAQs</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Security</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Contact</a>
              </div>
              <div className="flex flex-col">
                <a href="#" className="hover:text-gray-800 transition-colors">Partner</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Franchise</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Seller</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Warehouse</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Deliver</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Resources</a>
              </div>
              <div className="flex flex-col">
                <a href="#" className="hover:text-gray-800 transition-colors">Recipes</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Bistro</a>
                <a href="#" className="hover:text-gray-800 transition-colors">District</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Blinkit Ambulance</a>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6">
              <h4 className="font-semibold text-gray-900 text-[15px]">Categories</h4>
              <a href="#" className="text-[#0c831f] hover:underline text-[13px] font-semibold">see all</a>
            </div>
            <div className="grid grid-cols-3 gap-4 text-[13px] leading-[2.0] text-gray-500">
              <div className="flex flex-col">
                <a href="#" className="hover:text-gray-800 transition-colors">Bath & Body</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Beauty & Cosmetics</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Health & Pharma</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Atta, Rice & Dal</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Bakery & Biscuits</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Kitchenware & Appliances</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Drinks & Juices</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Sauces & Spreads</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Home & Lifestyle</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Stationery & Games</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Rakhi Gifts</a>
              </div>
              <div className="flex flex-col">
                <a href="#" className="hover:text-gray-800 transition-colors">Hair</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Feminine Hygiene</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Sexual Wellness</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Oil, Ghee & Masala</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Dry Fruits & Cereals</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Chips & Namkeen</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Tea, Coffee & Milk Drinks</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Paan Corner</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Cleaners & Repellents</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Print Store</a>
              </div>
              <div className="flex flex-col">
                <a href="#" className="hover:text-gray-800 transition-colors">Skin & Face</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Baby Care</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Vegetables & Fruits</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Dairy, Bread & Eggs</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Chicken, Meat & Fish</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Sweets & Chocolates</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Instant Food</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Ice Cream & More</a>
                <a href="#" className="hover:text-gray-800 transition-colors">Electronics</a>
                <a href="#" className="hover:text-gray-800 transition-colors">E-Gift Cards</a>
              </div>
            </div>
          </div>

        </div>

        {/* Middle Row: Copyright, App Download, Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between py-8 gap-6 border-b border-gray-100">
          <div className="text-gray-400 text-[13.5px]">
            © Blink Commerce Private Limited, 2016-2026
          </div>
          
          <div className="flex items-center gap-3">
            <span className="font-semibold text-gray-700 text-[13.5px]">Download App</span>
            <a href="#" className="hover:opacity-85 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play Store" className="h-8 w-auto" />
            </a>
            <a href="#" className="hover:opacity-85 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8 w-auto" />
            </a>
          </div>
          
          <div className="flex items-center gap-3">
            <a href="#" className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="Facebook">
              <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="Twitter">
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="Instagram">
              <svg className="w-4.5 h-4.5 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="LinkedIn">
              <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:opacity-80 transition-opacity" aria-label="Threads">
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M12.75 2C6.81 2 2 6.81 2 12.75S6.81 23.5 12.75 23.5c4.78 0 8.35-3.05 9-7.5h-2.57c-.57 3.05-3.18 5-6.43 5-4.56 0-8.25-3.69-8.25-8.25S8.19 4.5 12.75 4.5s8.25 3.69 8.25 8.25c0 2.28-1.52 3.75-3.25 3.75-1.04 0-1.87-.65-1.87-1.87v-5.63c0-.62-.5-1.12-1.12-1.12h-3c-2.07 0-3.75 1.68-3.75 3.75s1.68 3.75 3.75 3.75c1.47 0 2.58-.87 3.09-2.07.49 1.25 1.69 2.07 3.41 2.07 3 0 5.75-2.45 5.75-6.25C23.5 6.81 18.69 2 12.75 2zm-1.87 13.88c-1.03 0-1.88-.85-1.88-1.88s.85-1.88 1.88-1.88 1.88.85 1.88 1.88-.85 1.88-1.88 1.88z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Disclaimer Bottom Text */}
        <div className="py-6 text-gray-400 text-[11px] leading-relaxed">
          &ldquo;Blinkit&rdquo; is owned &amp; managed by &ldquo;Blink Commerce Private Limited&rdquo; and is not related, linked or interconnected in whatsoever manner or nature, to &ldquo;GROFFR.COM&rdquo; which is a real estate services business operated by &ldquo;Redstone Consultancy Services Private Limited&rdquo;.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
