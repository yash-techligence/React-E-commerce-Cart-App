import React from 'react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { Link } from 'react-router-dom';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, increaseQty, decreaseQty, removeFromCart, totalPrice } = useCart();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-gray-900 dark:text-white" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors focus:outline-none"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400 space-y-4">
              <ShoppingBag className="w-16 h-16 text-gray-200 dark:text-gray-700" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <button
                onClick={onClose}
                className="text-black dark:text-white font-semibold hover:underline"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex space-x-4">
                <div className="w-20 h-20 bg-white rounded-lg p-2 flex-shrink-0 border border-gray-200 dark:border-gray-700">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="text-sm font-bold text-gray-900 dark:text-white mt-1">
                    ${(item.price * item.qty).toFixed(2)}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-2">
                    <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-800 rounded-lg p-1 border border-gray-200 dark:border-gray-700">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded shadow-sm transition-all focus:outline-none"
                      >
                        <Minus className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                      </button>
                      <span className="text-sm font-medium w-4 text-center dark:text-white">{item.qty}</span>
                      <button
                        onClick={() => increaseQty(item.id)}
                        className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded shadow-sm transition-all focus:outline-none"
                      >
                        <Plus className="w-3 h-3 text-gray-600 dark:text-gray-300" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-full transition-colors focus:outline-none"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 dark:border-gray-800 p-6 bg-gray-50 dark:bg-gray-900/50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-base font-medium text-gray-600 dark:text-gray-400">Subtotal</span>
              <span className="text-xl font-black text-gray-900 dark:text-white">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <Link
              to="/checkout"
              onClick={onClose}
              className="w-full flex items-center justify-center bg-black dark:bg-white text-white dark:text-black py-4 rounded-xl font-bold text-lg hover:bg-gray-800 dark:hover:bg-gray-200 active:scale-[0.98] transition-all focus:outline-none"
            >
              Go to Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
