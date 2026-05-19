import { UtensilsCrossed, Github, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-card text-text pt-24 pb-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="md:col-span-2 space-y-8">
          <Link to="/" className="flex items-center gap-2 group w-fit">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">DineFlow</span>
          </Link>
          <p className="text-muted max-w-sm leading-relaxed text-sm">
            Revolutionizing the fine dining industry through the perfect harmony of culinary arts and adaptive intelligence. 
            Join us for an unforgettable journey of taste and innovation.
          </p>
          <div className="flex gap-6">
            <Instagram className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
            <Github className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-text">Navigation</h4>
          <ul className="space-y-4 text-sm text-muted font-medium">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-primary transition-colors">Menu</Link></li>
            <li><Link to="/deals" className="hover:text-primary transition-colors">Deals</Link></li>
            <li><Link to="/orders" className="hover:text-primary transition-colors">Dashboard</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-text">Contact</h4>
          <ul className="space-y-4 text-sm text-muted font-medium font-sans">
            <li>123 Digital Way<br />Cloud District, CA 94043</li>
            <li>+1 (555) 000-1111</li>
            <li>support@dineflow.io</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-24 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted font-black">
          © 2024 DineFlow Digital. All rights reserved.
        </p>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-muted font-black">
          <span className="hover:text-primary cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Terms</span>
        </div>
      </div>
    </footer>
  );
}
