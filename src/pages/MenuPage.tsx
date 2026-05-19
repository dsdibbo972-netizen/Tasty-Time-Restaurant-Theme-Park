import React, { useState, useMemo } from 'react';
import { MOCK_MENU } from '../constants';
import { useCart } from '../lib/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Plus, Info, CheckCircle2 } from 'lucide-react';
import { MenuItem } from '../types';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllergens, setShowAllergens] = useState(false);
  const { addToCart } = useCart();

  const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

  const filteredMenu = useMemo(() => {
    return MOCK_MENU.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 space-y-16">
      <header className="space-y-8 text-center max-w-2xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">The <span className="text-primary">Digital</span> Menu</h1>
        <p className="text-muted">A curated selection of our finest creations, highlighting seasonal ingredients and modern techniques.</p>
      </header>

      {/* Controls */}
      <div className="sticky top-[80px] z-40 bg-bg/95 backdrop-blur-sm border-y border-border py-6 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-8 overflow-x-auto pb-2 no-scrollbar w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`nav-item whitespace-nowrap ${activeCategory === cat ? 'text-primary' : 'text-muted'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input 
                type="text" 
                placeholder="Search flavors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
            <button 
              onClick={() => setShowAllergens(!showAllergens)}
              className={`p-2 rounded-lg transition-colors ${showAllergens ? 'bg-primary/10 text-primary' : 'bg-card border border-border hover:bg-muted/5'}`}
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        <AnimatePresence mode="popLayout">
          {filteredMenu.map((item: MenuItem) => (
            <MenuItemCard key={item.id} item={item} showAllergens={showAllergens} onAdd={() => addToCart(item)} />
          ))}
        </AnimatePresence>
      </div>

      {filteredMenu.length === 0 && (
        <div className="py-24 text-center space-y-4">
          <h3 className="text-2xl font-serif italic text-ink/40">No items match your search.</h3>
          <button onClick={() => {setSearchQuery(''); setActiveCategory('All');}} className="text-gold text-sm font-bold uppercase tracking-widest underline">Reset Filters</button>
        </div>
      )}
    </div>
  );
}

function MenuItemCard({ item, showAllergens, onAdd }: { item: MenuItem, showAllergens: boolean, onAdd: () => void, key?: string }) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAdd();
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group space-y-6"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted/5">
        <img 
          src={item.imageUrl} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
        />
        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
           <p className="text-white text-xs line-clamp-2 font-medium">{item.description}</p>
        </div>
        
        {isAdded && (
          <div className="absolute inset-0 bg-primary/90 flex items-center justify-center text-white animate-in fade-in zoom-in">
            <CheckCircle2 className="w-12 h-12" />
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-widest font-bold text-primary">{item.category}</span>
            <h4 className="text-xl font-bold leading-tight">{item.name}</h4>
          </div>
          <span className="text-lg font-bold text-text">${item.price}</span>
        </div>

        {showAllergens && item.allergens.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {item.allergens.map(a => (
              <span key={a} className="text-[10px] bg-muted/10 px-2 py-0.5 rounded-md text-muted font-bold border border-border">{a}</span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 text-muted">
            <Info className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.calories} kcal</span>
          </div>
          
          <button 
            onClick={handleAdd}
            className="btn-primary py-2 px-4 text-xs"
          >
            <Plus className="w-3 h-3 mr-2" />
            Add to Order
          </button>
        </div>
      </div>
    </motion.div>
  );
}
