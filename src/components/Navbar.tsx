import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, UtensilsCrossed, Menu as MenuIcon, X } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { useCart } from '../lib/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function Navbar() {
  const { user, login, logout } = useAuth();
  const { items } = useCart();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Deals', path: '/deals' },
    { name: 'My Orders', path: '/orders' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border pt-6 pb-4">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">DineFlow</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-item ${location.pathname === link.path ? 'text-primary' : 'text-muted'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link to="/menu" className="relative p-2 hover:bg-muted/10 rounded-lg transition-colors">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted">Member</p>
                <p className="text-xs font-semibold">{user.displayName?.split(' ')[0]}</p>
              </div>
              <button 
                onClick={() => logout()}
                className="w-8 h-8 rounded-full overflow-hidden border border-border hover:border-primary transition-colors"
                title="Logout"
              >
                <img src={user.photoURL || ''} alt="Profile" className="w-full h-full object-cover" />
              </button>
            </div>
          ) : (
            <button
              onClick={login}
              className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors"
            >
              <User className="w-4 h-4" />
              Sign In
            </button>
          )}

          <button 
            className="md:hidden p-2 hover:bg-muted/10 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-card border-b border-border px-6 py-8 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-xl font-bold ${location.pathname === link.path ? 'text-primary' : 'text-text'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
