import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import CartPage from './pages/CartPage';
import './index.css';

function App() {
  const [cart, setCart] = React.useState({});

  const updateCart = (item, change) => {
    const id = item.id || item.ID;
    setCart(prev => {
      const current = prev[id];
      const newQty = (current ? current.qty : 0) + change;
      if (newQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return {
        ...prev,
        [id]: { item, qty: newQty }
      };
    });
  };

  const totalQty = Object.values(cart).reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = Object.values(cart).reduce((sum, entry) => {
    const price = entry.item.price || entry.item.SP || 0;
    return sum + (entry.qty * price);
  }, 0);

  return (
    <BrowserRouter>
      <div className="font-sans bg-white min-h-screen flex flex-col justify-between">
        <div>
          <Header totalQty={totalQty} totalPrice={totalPrice} />
          <main className="pb-10">
            <Routes>
              <Route path="/" element={<Home cart={cart} updateCart={updateCart} />} />
              <Route path="/cart" element={<CartPage cart={cart} updateCart={updateCart} />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
