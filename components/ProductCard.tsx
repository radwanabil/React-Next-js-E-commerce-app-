'use client';

import { useState } from 'react';
import { useAppDispatch } from '../lib/hooks';
import { addToCart } from '../lib/features/cart/cartSlice';

export type Product = {
  id: number;
  title: string;
  price: number;
  slug: string;
  description: string;
  category: {
    id: number;
    name: string;
  };
  images: string[];
};

export default function ProductCard({ product }: { product: Product }) {
  const [isAdded, setIsAdded] = useState(false);
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setIsAdded(true);
    
    // Reset button state after 2 seconds
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col h-full">
      <div className="relative overflow-hidden shrink-0 bg-gradient-to-br from-gray-100 to-gray-200 h-56">
        {/* ID Badge - Enhanced */}
        <div className="absolute top-3 right-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1.5 rounded-full text-xs font-bold z-10 shadow-lg">
          #{product.id}
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-indigo-600 px-3 py-1.5 rounded-full text-xs font-semibold z-10 shadow-md">
          {product.category.name}
        </div>
        
        <img
          src={product.images[0]}
          alt={product.title}
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
          <h2 className="font-bold text-base line-clamp-2 mb-2 text-gray-900 group-hover:text-indigo-600 transition-colors">
            {product.title}
          </h2>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
            {product.description}
          </p>
        </div>
        
        <div className="border-t border-gray-100 pt-4 space-y-3 mt-4">
          {/* Price Section */}
          <div>
            <p className="text-xs text-gray-500 mb-1">Price</p>
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              ${product.price}
            </span>
          </div>
          
          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg ${
              isAdded
                ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
            }`}
          >
            {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}