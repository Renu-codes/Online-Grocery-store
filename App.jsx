import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Footer from './components/Footer';
import ProductShowcase from './components/ProductShowcase';
import Testimonials from './components/Testimonials';
import Newsletter from './components/NewsLetter';
import FloatingChat from './components/FloatingChat';
import CartSidebar from './components/CartSiderbar';

function App() {
const [cartItems, setCartItems] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Add product to cart (with quantity)
  const handleAddToCart = (product) => {
    
    setCartItems((prevItems) => {
      const existing = prevItems.find(item => item.id === product.id);
      if (existing) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Cart count = sum of quantities
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
    <>
     <Navbar cartCount={cartCount} onCartClick={toggleSidebar}/> 
      <Hero />
      <Features />
      <ProductShowcase onAddToCart={handleAddToCart} />
      <Testimonials />
      <About />
      <Newsletter />
      <Footer />
       <CartSidebar
        isOpen={sidebarOpen}
         onClose={toggleSidebar}
          cartItems={cartItems}
           setCartItems={setCartItems} />
      <FloatingChat />
    </>
  );
}

export default App;