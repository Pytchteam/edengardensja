import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Search, Filter, ArrowRight } from 'lucide-react';
import { ALL_PRODUCTS, INDIVIDUAL_HERBS, ROOT_TONICS, JUICE_BLENDS } from '../constants';
import { Link } from 'react-router-dom';

export default function Shop() {
  const [activeCategory, setActiveCategory] = React.useState<'all' | 'herb' | 'tonic' | 'juice'>('all');

  const filteredProducts = activeCategory === 'all' 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl mb-6"
            >
              The Eden <span className="text-eden-gold italic">Shop</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-eden-green/70"
            >
              Premium Caribbean herbs, tonics, and juices. Wildcrafted, lab-tested, and ethically sourced.
            </motion.p>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === 'all' ? 'bg-eden-green text-eden-gold' : 'bg-eden-cream text-eden-green hover:bg-eden-green/10'}`}
            >
              All
            </button>
            <button 
              onClick={() => setActiveCategory('herb')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === 'herb' ? 'bg-eden-green text-eden-gold' : 'bg-eden-cream text-eden-green hover:bg-eden-green/10'}`}
            >
              Herbs
            </button>
            <button 
              onClick={() => setActiveCategory('tonic')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === 'tonic' ? 'bg-eden-green text-eden-gold' : 'bg-eden-cream text-eden-green hover:bg-eden-green/10'}`}
            >
              Tonics
            </button>
            <button 
              onClick={() => setActiveCategory('juice')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === 'juice' ? 'bg-eden-green text-eden-gold' : 'bg-eden-cream text-eden-green hover:bg-eden-green/10'}`}
            >
              Juices
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-[32px] overflow-hidden group flex flex-col h-full"
            >
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-eden-green">
                  {product.price}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs uppercase tracking-widest text-eden-gold font-bold mb-2">{product.category}</div>
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-sm text-eden-green/60 mb-6 flex-grow">{product.description}</p>
                <button className="w-full bg-eden-green text-eden-gold py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-eden-green-dark transition-all">
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
