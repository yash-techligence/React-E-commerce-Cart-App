import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import { Loader2 } from 'lucide-react';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';
import { useTheme } from './hooks/useTheme';

const Checkout = lazy(() => import('./pages/Checkout'));

function App() {
  useTheme(); // Initialize theme

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
          <Navbar />
          <main className="flex-grow">
            <Suspense
              fallback={
                <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
                  <Loader2 className="w-10 h-10 text-black dark:text-white animate-spin mb-4" />
                  <p className="text-gray-500 dark:text-gray-400 font-medium">Loading page...</p>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </Router>
      <Toaster position="bottom-right" />
    </CartProvider>
  );
}

export default App;
