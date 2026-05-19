import { motion } from 'motion/react';
import { ArrowRight, Star, Clock, ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';
import AIRecommendations from '../components/AIRecommendations';

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=2000" 
            alt="Fine Dining" 
            className="w-full h-full object-cover opacity-10 scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 border border-border rounded-full text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-primary bg-primary/5">
              Est. 2024 • Private Kitchen
            </span>
            <h1 className="text-6xl md:text-8xl font-bold leading-[1.1] tracking-tight mb-8">
              Digital Transformation <br /> <span className="text-primary">In Every</span> <br /> Dish
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-medium leading-relaxed">
              Experience the convergence of traditional culinary mastery and 
              modern digital innovation. Personalized by AI, crafted for you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8"
          >
            <Link to="/menu" className="btn-primary flex items-center gap-3">
              Explore Our Menu <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/deals" className="btn-outline">
              Member Benefits
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AI Recommendations */}
      <AIRecommendations />

      {/* Featured Stats */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-border py-16">
          <div className="text-center space-y-4">
            <ChefHat className="w-8 h-8 mx-auto text-primary" />
            <h3 className="text-2xl font-bold">Curated Excellence</h3>
            <p className="text-sm text-muted">Selected by Michelin-trained chefs with over 20 years of expertise.</p>
          </div>
          <div className="text-center space-y-4">
            <Star className="w-8 h-8 mx-auto text-primary" />
            <h3 className="text-2xl font-bold">AI Integration</h3>
            <p className="text-sm text-muted">Our adaptive intelligence learns your preferences for a bespoke experience.</p>
          </div>
          <div className="text-center space-y-4">
            <Clock className="w-8 h-8 mx-auto text-primary" />
            <h3 className="text-2xl font-bold">Swift Service</h3>
            <p className="text-sm text-muted">Enjoy gourmet dining with real-time tracking and priority handling.</p>
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Seasonal <span className="text-primary italic">Highlights</span></h2>
            <p className="text-muted max-w-md">Our culinary team continuously updates our specials to reflect the freshest seasonal ingredients.</p>
          </div>
          <Link to="/menu" className="text-primary text-sm font-bold uppercase tracking-widest flex items-center gap-2 hover:translate-x-2 transition-transform">
            View Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: 'Truffle Porcini Risotto',
              desc: 'Acquerello rice, forest porcini, fresh winter truffle, 36-month aged parmesan.',
              price: 32,
              img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800'
            },
            {
              name: 'Wagyu Ribeye',
              desc: 'A5 Miyazki wagyu, smoked bone marrow butter, heirloom baby carrots.',
              price: 85,
              img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
            },
            {
              name: 'Saffron Scallops',
              desc: 'Hand-dived scallops, Persian saffron emulsion, squid ink coral crisp.',
              price: 42,
              img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800'
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="group space-y-6 card-minimal"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted/5">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-lg font-bold">{item.name}</h4>
                  <p className="text-xs text-muted mt-1 max-w-[200px]">{item.desc}</p>
                </div>
                <span className="text-lg font-bold text-primary">${item.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
