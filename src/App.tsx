import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { CartProvider } from '@/context/CartContext';
import { Navigation } from '@/components/Navigation';
import { Home } from '@/pages/Home';
import { Shop } from '@/pages/Shop';
import { Product } from '@/pages/Product';
import { Collections } from '@/pages/Collections';
import { About } from '@/pages/About';
import { Contact } from '@/pages/Contact';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="relative min-h-screen bg-[#F6F5F2]">
          {/* Grain Overlay */}
          <div className="grain-overlay" />
          
          {/* Navigation */}
          <Navigation />
          
          {/* Main Content */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          
          {/* Toast Notifications */}
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              style: {
                background: '#2B2B2B',
                color: '#fff',
                border: 'none',
              },
            }}
          />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
