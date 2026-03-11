import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import QuizPage from './pages/QuizPage';
import Systems from './pages/Systems';
import Library from './pages/Library';
import Programs from './pages/Programs';
import Shop from './pages/Shop';
import HerbsAndRoots from './pages/HerbsAndRoots';
import JuiceBlends from './pages/JuiceBlends';
import Blog from './pages/Blog';
import Consultation from './pages/Consultation';
import { AlertCircle, Leaf, Phone } from 'lucide-react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function BootLoader() {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-eden-green-dark flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-eden-green p-6 rounded-full mb-6"
      >
        <Leaf className="w-12 h-12 text-eden-gold" />
      </motion.div>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-eden-cream font-display text-2xl tracking-widest uppercase"
      >
        Eden Gardens <span className="text-eden-gold">JA</span>
      </motion.h2>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: 100 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="h-0.5 bg-eden-gold mt-4"
      />
    </motion.div>
  );
}

function StickyCTA() {
  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-6 left-6 right-6 z-40 md:hidden"
    >
      <Link to="/quiz" className="w-full btn-primary flex items-center justify-center gap-2 shadow-2xl">
        <Leaf className="w-5 h-5" />
        Find Your Path
      </Link>
    </motion.div>
  );
}

import { Link } from 'react-router-dom';

function Footer() {
// ... existing footer code ...
  return (
    <footer className="bg-eden-green-dark text-eden-cream pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <h3 className="text-3xl font-display mb-6">Eden Gardens <span className="text-eden-gold">JA</span></h3>
            <p className="text-eden-cream/60 max-w-sm mb-8">
              Guided natural wellness ecosystem sourcing premium herbs and roots from the heart of the Caribbean.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-eden-gold transition-colors cursor-pointer">IG</div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-eden-gold transition-colors cursor-pointer">FB</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-eden-gold uppercase tracking-widest text-xs">Explore</h4>
            <ul className="space-y-4 text-eden-cream/70">
              <li><Link to="/systems" className="hover:text-eden-gold transition-colors">Healing Systems</Link></li>
              <li><Link to="/shop" className="hover:text-eden-gold transition-colors">Shop All</Link></li>
              <li><Link to="/library" className="hover:text-eden-gold transition-colors">Herb Library</Link></li>
              <li><Link to="/quiz" className="hover:text-eden-gold transition-colors">Wellness Quiz</Link></li>
              <li><Link to="/blog" className="hover:text-eden-gold transition-colors">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-eden-gold uppercase tracking-widest text-xs">Support</h4>
            <ul className="space-y-4 text-eden-cream/70">
              <li><Link to="/consultation" className="hover:text-eden-gold transition-colors">Book Consultation</Link></li>
              <li><Link to="/programs" className="hover:text-eden-gold transition-colors">Wellness Programs</Link></li>
              <li><a href="#" className="hover:text-eden-gold transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-eden-gold transition-colors">FAQs</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-eden-cream/40">© 2026 Eden Gardens JA. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-eden-cream/40">
            <a href="#" className="hover:text-eden-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-eden-cream transition-colors">Terms of Service</a>
          </div>
        </div>

        {/* Mandatory Medical Disclaimer */}
        <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10 flex gap-4 items-start">
          <AlertCircle className="w-6 h-6 text-eden-gold shrink-0 mt-1" />
          <p className="text-xs text-eden-cream/50 leading-relaxed">
            <strong>Safety Disclaimer:</strong> The information provided on this website is for educational purposes only and is not intended as medical advice, diagnosis, or treatment. Our products are traditional herbal supports and have not been evaluated by the FDA. Always consult with a qualified healthcare professional before starting any new herbal protocol, especially if you are pregnant, nursing, taking prescription medications, or have a pre-existing medical condition. If you experience a medical emergency, please contact your local emergency services immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <AnimatePresence>
        {loading && <BootLoader key="loader" />}
      </AnimatePresence>
      
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/systems" element={<Systems />} />
              <Route path="/library" element={<Library />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/herbs-and-roots" element={<HerbsAndRoots />} />
              <Route path="/juice-blends" element={<JuiceBlends />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/consultation" element={<Consultation />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </AnimatePresence>
        </main>
        <StickyCTA />
        <Footer />
      </div>
    </Router>
  );
}
