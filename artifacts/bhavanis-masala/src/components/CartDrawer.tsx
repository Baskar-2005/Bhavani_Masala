import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartContext } from '@/contexts/CartContext';

export function CartDrawer() {
  const { isDrawerOpen, setIsDrawerOpen, items, updateQty, totalPrice, totalItems } = useCartContext();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#F8F1E7]/95 backdrop-blur-xl border-l border-white/40 shadow-2xl z-[70] flex flex-col"
          >
            <div className="p-6 flex items-center justify-between border-b border-black/10">
              <h2 className="text-2xl font-bold text-[#2D241F]">Your Cart</h2>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                <X className="text-[#2D241F]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-[#8A5A44]/60">
                  <ShoppingBag size={64} className="mb-4 opacity-50" />
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <Button onClick={() => setIsDrawerOpen(false)} variant="outline" className="mt-4 border-[#8A5A44]/30 text-[#8A5A44]">
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                items.map(item => (
                  <div key={`${item.id}-${item.weight}`} className="flex items-center gap-4 bg-white/60 p-4 rounded-2xl border border-white">
                    <div className="flex-1">
                      <h4 className="font-bold text-[#2D241F]">{item.name}</h4>
                      <p className="text-sm text-[#8A5A44]">{item.weight}</p>
                      <div className="text-[#EFBF3A] font-bold mt-1">₹{item.price}</div>
                    </div>
                    <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-full border border-black/5">
                      <button onClick={() => updateQty(item.id, item.weight, item.qty - 1)} className="p-1 hover:bg-black/5 rounded-full text-[#2D241F]">
                        <Minus size={16} />
                      </button>
                      <span className="font-medium text-[#2D241F] w-4 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.weight, item.qty + 1)} className="p-1 hover:bg-black/5 rounded-full text-[#2D241F]">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white/80 border-t border-black/10 backdrop-blur-md space-y-4">
                <div className="flex justify-between items-center text-lg font-bold text-[#2D241F]">
                  <span>Total</span>
                  <span className="text-2xl text-[#EFBF3A]">₹{totalPrice}</span>
                </div>
                <Button 
                  onClick={() => alert("Order inquiry sent!")}
                  className="w-full bg-[#C73E2D] hover:bg-[#C73E2D]/90 text-white py-6 rounded-xl text-lg font-bold shadow-lg"
                >
                  Proceed to Checkout ({totalItems} items)
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
