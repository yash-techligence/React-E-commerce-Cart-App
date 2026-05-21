import React from 'react';
import { Star } from 'lucide-react';

const ProductCard = React.memo(({ product, onAddToCart }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 overflow-hidden flex flex-col group border border-transparent dark:border-gray-700">
      <div className="h-64 overflow-hidden p-6 relative flex items-center justify-center bg-white">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="object-contain h-full w-full group-hover:scale-110 transition-transform duration-300 mix-blend-multiply"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-gray-700 dark:text-gray-300 shadow-sm border border-gray-100 dark:border-gray-700">
          {product.category}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow border-t border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 line-clamp-2 mb-2" title={product.title}>
          {product.title}
        </h3>
        <div className="flex items-center space-x-1 mb-4">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{product.rating}</span>
          <span className="text-sm text-gray-400 dark:text-gray-500">({product.reviews ? product.reviews.length : product.stock} reviews)</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-black text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-800 dark:hover:bg-gray-200 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
