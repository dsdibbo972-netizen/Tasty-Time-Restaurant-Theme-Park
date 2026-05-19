import { useState } from 'react';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_MENU } from '../constants';

export default function AIRecommendations() {
  const [preferences, setPreferences] = useState('');
  const [recommendations, setRecommendations] = useState<{name: string, reason: string}[] | null>(null);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!preferences) return;
    setLoading(true);
    try {
      const response = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferences, menu: MOCK_MENU })
      });
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      console.error('AI Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-24 bg-card rounded-3xl border border-border shadow-sm">
      <div className="space-y-12 text-center">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Intelligent <span className="text-primary italic">Pairing</span></h2>
          <p className="text-muted max-w-lg mx-auto">Tell our AI what flavors you're craving today, and we'll curate a selection just for you.</p>
        </div>

        <div className="relative max-w-xl mx-auto">
          <input 
            type="text" 
            placeholder="e.g. 'Something rich but seafood-based...'"
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            className="w-full bg-bg border border-border rounded-xl pl-8 pr-32 py-4 font-sans text-sm focus:ring-2 focus:ring-primary/20 outline-none shadow-inner"
          />
          <button 
            onClick={getRecommendations}
            disabled={loading || !preferences}
            className="absolute right-2 top-2 bottom-2 btn-primary px-6 rounded-lg text-xs"
          >
            {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <><Sparkles className="w-3 h-3 mr-2" /> Match</>}
          </button>
        </div>

        <AnimatePresence>
          {recommendations && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
            >
              {recommendations.map((rec, i) => (
                <div key={i} className="bg-bg p-8 rounded-2xl border border-border space-y-4 transition-all hover:border-primary/30">
                  <h4 className="text-lg font-bold text-primary">{rec.name}</h4>
                  <p className="text-xs text-muted font-medium leading-relaxed">{rec.reason}</p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {recommendations && (
          <button 
            onClick={() => setRecommendations(null)}
            className="text-[10px] uppercase tracking-widest font-black text-ink/30 hover:text-gold transition-colors"
          >
            Clear Recommendations
          </button>
        )}
      </div>
    </section>
  );
}
