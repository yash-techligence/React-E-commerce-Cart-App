import React, { useMemo } from 'react';
import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, totalItems, totalPrice, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = React.useState(false);

  // useMemo to calculate tax and final total to prevent recalculation on every render
  const { tax, finalTotal } = useMemo(() => {
    const calculatedTax = totalPrice * 0.1; // 10% tax
    return {
      tax: calculatedTax,
      finalTotal: totalPrice + calculatedTax,
    };
  }, [totalPrice]);

  const handleCheckout = () => {
    setIsSuccess(true);
    clearCart();
  };

  if (isSuccess) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
          Thank you for your purchase. Your order is being processed.
        </p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shopping</span>
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Checkout</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Your cart is empty. Add some products first!</p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Shopping</span>
      </Link>

      <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-8">Checkout Summary</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Cart Items */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Review Your Items</h2>
            </div>
            <div className="p-6 divide-y divide-gray-100 dark:divide-gray-800">
              {cart.map((item) => (
                <div key={item.id} className="py-6 first:pt-0 last:pb-0 flex space-x-6">
                  <div className="w-24 h-24 bg-white rounded-xl p-3 flex-shrink-0 border border-gray-200 dark:border-gray-700">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-base font-bold text-gray-800 dark:text-gray-200 line-clamp-2 mb-2">
                      {item.title}
                    </h3>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">Qty: {item.qty}</div>
                    <div className="text-lg font-black text-gray-900 dark:text-white">
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-gray-900 dark:bg-gray-800 text-white rounded-2xl p-8 sticky top-24 shadow-xl border border-transparent dark:border-gray-700">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-gray-300">
                <span>Total Items</span>
                <span className="font-medium text-white">{totalItems}</span>
              </div>
              <div className="flex justify-between items-center text-gray-300">
                <span>Subtotal</span>
                <span className="font-medium text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-300">
                <span>Estimated Tax (10%)</span>
                <span className="font-medium text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-300">
                <span>Delivery</span>
                <span className="font-medium text-green-400">Free</span>
              </div>
            </div>
            
            <div className="border-t border-gray-700 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-gray-100">Total</span>
                <span className="text-3xl font-black text-white">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-white dark:bg-gray-100 text-black py-4 rounded-xl font-bold text-lg hover:bg-gray-100 dark:hover:bg-white active:scale-[0.98] transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
