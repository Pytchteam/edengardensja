import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: 'Healing Systems', path: '/systems' },
    { name: 'Herbs & Roots', path: '/herbs-and-roots' },
    { name: 'Juice Blends', path: '/juice-blends' },
    { name: 'Wellness Programs', path: '/programs' },
    { name: 'Herb Library', path: '/library' },
    { name: 'Blog', path: '/blog' },
    { name: 'Shop', path: '/shop' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card rounded-full px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-eden-green p-2 rounded-full group-hover:rotate-12 transition-transform">
              <Leaf className="w-5 h-5 text-eden-gold" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight">Eden Gardens <span className="text-eden-gold">JA</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-eden-gold ${location.pathname === link.path ? 'text-eden-gold' : 'text-eden-green-dark'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/consultation" className="bg-eden-green text-eden-cream px-6 py-2 rounded-full text-sm font-medium hover:bg-eden-green-dark transition-all">
              Book Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-6 right-6 md:hidden"
          >
            <div className="glass-card rounded-3xl p-6 flex flex-col gap-4">
              {links.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium p-2"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/consultation" 
                onClick={() => setIsOpen(false)}
                className="bg-eden-green text-eden-cream text-center py-4 rounded-2xl font-medium"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
