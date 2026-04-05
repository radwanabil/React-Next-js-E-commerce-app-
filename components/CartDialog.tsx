'use client';

import { useRef } from 'react';
import { useAppSelector, useAppDispatch } from '../lib/hooks';
import { removeFromCart } from '../lib/features/cart/cartSlice';

interface CartDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDialog({ isOpen, onClose }: CartDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

  // Sync dialog open/close state with React component
  if (isOpen && dialogRef.current && !dialogRef.current.open) {
    dialogRef.current.showModal();
  } else if (!isOpen && dialogRef.current && dialogRef.current.open) {
    dialogRef.current.close();
  }

  const handleRemoveItem = (itemId: number) => {
    dispatch(removeFromCart(itemId));
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    // Only close if clicking on the dialog backdrop itself, not the content
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      onClose={onClose}
      className="fixed inset-0 m-auto w-full max-w-lg rounded-3xl shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-md p-0 border border-gray-100 bg-white"
    >
      <div className="max-h-[90vh] overflow-y-auto custom-scrollbar">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-gray-100 bg-white/80 backdrop-blur-xl">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close dialog"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-16 h-16 mx-auto text-gray-300 mb-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
              <p className="text-gray-400 text-sm mt-2">
                Add some items to get started!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Cart Items List */}
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-base line-clamp-2 group-hover:text-indigo-600 transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-lg font-bold text-indigo-600">
                        ${item.price.toFixed(2)}
                      </span>
                      <span className="px-3 py-1 bg-gray-50 rounded-full text-xs font-semibold text-gray-600 border border-gray-200">
                        Qty: {item.quantity}
                      </span>
                      <span className="text-sm font-medium text-gray-500">
                        Subtotal: ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="ml-4 p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200 flex-shrink-0"
                    aria-label={`Remove ${item.title} from cart`}
                    title="Remove item"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18"></path>
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                      <line x1="10" y1="11" x2="10" y2="17"></line>
                      <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Total */}
        {cartItems.length > 0 && (
          <div className="sticky bottom-0 z-10 border-t border-gray-100 bg-white/80 backdrop-blur-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <span className="text-lg font-medium text-gray-600">Total</span>
              <span className="text-3xl font-extrabold text-gray-900 tracking-tight">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all duration-200 transform hover:scale-105"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
