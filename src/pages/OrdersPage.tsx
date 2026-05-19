import { useCart } from '../lib/CartContext';
import { useAuth } from '../lib/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, Trash2, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function OrdersPage() {
  const { items, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user, login } = useAuth();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = () => {
    if (!user) {
      login();
      return;
    }
    // Simple mock checkout
    setIsCheckingOut(true);
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
      alert('Thank you! Your order at Lumina has been received and is being prepared.');
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-8 px-6 text-center">
        <div className="w-24 h-24 bg-muted/10 rounded-2xl flex items-center justify-center">
          <ShoppingBag className="w-10 h-10 text-muted/40" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Your tray is empty</h2>
          <p className="text-muted max-w-xs mx-auto">Explore our culinary collection and select your desires.</p>
        </div>
        <Link to="/menu" className="btn-primary">View Collection</Link>
      </div>
    );
  }

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
      <div className="lg:col-span-2 space-y-12">
        <h1 className="text-5xl font-bold tracking-tight">Your <span className="text-primary italic">Selection</span></h1>
        
        <div className="space-y-8">
          {items.map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-8 group card-minimal"
            >
              <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-xl bg-muted/5 border border-border">
                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover transition-all" />
              </div>
              <div className="flex-grow flex flex-col justify-between py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{item.name}</h3>
                    <p className="text-sm text-muted font-medium">{item.category}</p>
                  </div>
                  <span className="text-lg font-bold">${item.price * item.quantity}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 bg-bg rounded-lg border border-border px-3 py-1">
                    <button onClick={() => updateQuantity(item.id, -1)} className="hover:text-primary transition-colors"><Minus className="w-4 h-4" /></button>
                    <span className="text-sm font-bold min-w-[20px] text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="hover:text-primary transition-colors"><Plus className="w-4 h-4" /></button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-muted/30 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="sticky top-[120px] space-y-8 bg-card border border-border rounded-2xl p-10 shadow-sm">
          <h2 className="text-2xl font-bold border-b border-border pb-6">Summary</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted font-semibold uppercase tracking-widest text-[10px]">Subtotal</span>
              <span className="font-bold text-lg">${total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted font-semibold uppercase tracking-widest text-[10px]">Service Fee</span>
              <span className="font-bold text-lg">${Math.round(total * 0.12)}</span>
            </div>
            <div className="pt-6 border-t border-border flex justify-between">
              <span className="text-xl font-bold italic">Total</span>
              <span className="text-2xl font-bold text-primary">${total + Math.round(total * 0.12)}</span>
            </div>
          </div>

          <button 
            disabled={isCheckingOut}
            onClick={handleCheckout}
            className="w-full btn-primary h-14 disabled:opacity-50"
          >
            {isCheckingOut ? (
              <span className="animate-pulse">Processing Transaction...</span>
            ) : (
              <>Complete Order <CreditCard className="w-5 h-5 ml-3" /></>
            )}
          </button>

          <p className="text-[10px] text-muted text-center uppercase tracking-widest font-black">
            System Priority Secure Lane 1
          </p>
        </div>
      </div>
    </div>
  );
}
