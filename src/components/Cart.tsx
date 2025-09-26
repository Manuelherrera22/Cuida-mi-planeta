'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/lib/store';
import { 
  ShoppingCart, 
  X, 
  Plus, 
  Minus, 
  Trash2,
  Package,
  ArrowRight,
  Leaf
} from 'lucide-react';
import Link from 'next/link';

const Cart = () => {
  const { 
    items, 
    isOpen, 
    toggleCart, 
    updateQuantity, 
    removeItem, 
    clearCart,
    getTotalItems,
    getTotalPrice,
    getTotalSavings
  } = useCartStore();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const totalSavings = getTotalSavings();

  return (
    <>
      {/* Cart Button */}
      <button
        onClick={toggleCart}
        className="relative p-2 text-slate-300 hover:text-white transition-colors"
      >
        <ShoppingCart className="h-6 w-6" />
        {totalItems > 0 && (
          <Badge className="absolute -top-1 -right-1 bg-green-600 text-white text-xs min-w-[20px] h-5 flex items-center justify-center">
            {totalItems}
          </Badge>
        )}
      </button>

      {/* Cart Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleCart}
              className="fixed inset-0 bg-black/50 z-40"
            />

            {/* Cart Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-700 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-700">
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-6 w-6 text-green-400" />
                  <h2 className="text-xl font-bold text-white">
                    Carrito ({totalItems})
                  </h2>
                </div>
                <button
                  onClick={toggleCart}
                  className="p-2 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Tu carrito está vacío
                    </h3>
                    <p className="text-slate-300 mb-6">
                      Agrega algunos productos sostenibles
                    </p>
                    <Button
                      onClick={toggleCart}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <Leaf className="h-4 w-4 mr-2" />
                      Explorar Productos
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50"
                      >
                        <div className="flex items-start space-x-3">
                          {/* Product Image */}
                          <div className="w-16 h-16 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Package className="h-8 w-8 text-slate-400" />
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-white truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs text-slate-400 mb-2">
                              {item.category}
                            </p>
                            
                            {/* Price */}
                            <div className="flex items-center space-x-2 mb-3">
                              <span className="text-sm font-bold text-white">
                                ${item.price}
                              </span>
                              {item.originalPrice && (
                                <span className="text-xs text-slate-400 line-through">
                                  ${item.originalPrice}
                                </span>
                              )}
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="p-1 bg-slate-700 hover:bg-slate-600 rounded text-slate-300 hover:text-white transition-colors"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="text-sm text-white min-w-[20px] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="p-1 bg-slate-700 hover:bg-slate-600 rounded text-slate-300 hover:text-white transition-colors"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              
                              <button
                                onClick={() => removeItem(item.id)}
                                className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t border-slate-700 p-6 space-y-4">
                  {/* Summary */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Subtotal:</span>
                      <span className="text-white">${totalPrice.toFixed(2)}</span>
                    </div>
                    {totalSavings > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-green-400">Ahorro:</span>
                        <span className="text-green-400">-${totalSavings.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Envío:</span>
                      <span className="text-green-400">Gratis</span>
                    </div>
                    <div className="border-t border-slate-600 pt-2">
                      <div className="flex justify-between">
                        <span className="font-semibold text-white">Total:</span>
                        <span className="font-bold text-white">${totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <Button
                      onClick={clearCart}
                      variant="outline"
                      className="w-full border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Vaciar Carrito
                    </Button>
                    
                    <Link href="/checkout" onClick={toggleCart}>
                      <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                        Proceder al Pago
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>

                  {/* Environmental Impact */}
                  <div className="bg-green-600/10 border border-green-600/20 rounded-lg p-3">
                    <div className="flex items-center space-x-2 mb-2">
                      <Leaf className="h-4 w-4 text-green-400" />
                      <span className="text-sm font-medium text-green-300">
                        Impacto Ambiental
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Con esta compra estás reduciendo {totalItems * 0.5}kg de residuos plásticos
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Cart;
