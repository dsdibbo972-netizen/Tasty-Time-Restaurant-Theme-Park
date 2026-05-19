import { motion } from 'motion/react';
import { Gift, Ticket, Sparkles, Clock, ArrowRight } from 'lucide-react';

export default function DealsPage() {
  const deals = [
    {
      title: 'First Tasting Experience',
      desc: 'Complimentary appetizer of your choice for first-time members.',
      code: 'FIRSTFLOW',
      color: 'bg-primary/5'
    },
    {
      title: 'Midweek Indulgence',
      desc: '50% off all dessert collections every Wednesday evening.',
      code: 'SWEETWED',
      color: 'bg-card'
    },
    {
      title: 'Exclusive Wine Pairing',
      desc: 'Unlock sommelier-selected pairings for any main course.',
      code: 'VINTAGE24',
      color: 'bg-primary/5'
    }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 space-y-24">
      <header className="space-y-8 text-center max-w-2xl mx-auto">
        <div className="flex justify-center">
          <div className="p-4 bg-primary/10 rounded-2xl">
            <Gift className="w-10 h-10 text-primary" />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Member <span className="text-primary">Privileges</span></h1>
        <p className="text-muted">As a DineFlow member, you unlock exclusive tasting menus, hidden discounts, and priority reservations.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {deals.map((deal, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-10 rounded-3xl ${deal.color} space-y-12 flex flex-col justify-between border border-border shadow-sm`}
          >
            <div className="space-y-6">
              <div className="w-12 h-12 bg-white border border-border rounded-xl flex items-center justify-center shadow-sm">
                <Ticket className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold leading-tight">{deal.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{deal.desc}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between border-t border-border pt-6">
                <span className="text-[10px] uppercase tracking-widest font-bold text-muted flex items-center gap-2">
                  <Clock className="w-3 h-3" /> 30d remaining
                </span>
                <span className="text-[10px] uppercase tracking-widest font-black text-text">Code: {deal.code}</span>
              </div>
              <button className="btn-primary w-full py-4 text-sm uppercase tracking-widest">
                Redeem Benefit
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Loyalty Section */}
      <section className="bg-primary text-white rounded-3xl p-16 md:p-24 relative overflow-hidden">
        <Sparkles className="absolute top-10 right-10 w-24 h-24 text-white/10" />
        <div className="relative z-10 max-w-2xl space-y-8">
          <span className="text-emerald-300 text-[10px] uppercase tracking-[0.4em] font-bold">Loyalty Rewards</span>
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">Elevate Your <br /> <span className="opacity-80">Dining Tier</span></h2>
          <p className="text-white/70 text-lg">Every plate brings you closer to exclusive masterclasses, private chef events, and much more.</p>
          <div className="flex gap-4 items-center">
             <div className="flex-grow bg-white/10 h-1.5 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 whileInView={{ width: '45%' }}
                 className="bg-emerald-400 h-full"
               />
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest">Prestige Tier (45%)</span>
          </div>
          <button className="flex items-center gap-3 text-white font-bold text-lg hover:translate-x-2 transition-all duration-300">
            Learn about rewards <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>
    </div>
  );
}
