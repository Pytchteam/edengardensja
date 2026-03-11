import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowRight, Calendar, User } from 'lucide-react';

export default function Blog() {
  const posts = [
    {
      title: "The Healing Power of Chaney Root",
      excerpt: "Discover how this traditional Jamaican root can boost your iron levels and physical stamina naturally.",
      date: "Mar 10, 2026",
      author: "Dr. Herbalist",
      image: "https://picsum.photos/seed/blog1/800/600"
    },
    {
      title: "5 Herbs for a Deep Blood Cleanse",
      excerpt: "Learn about the most effective Caribbean botanicals for purifying your internal systems.",
      date: "Mar 05, 2026",
      author: "Wellness Guide",
      image: "https://picsum.photos/seed/blog2/800/600"
    },
    {
      title: "Traditional Remedies for Hair Growth",
      excerpt: "Why Jamaican heritage knowledge is the secret to healthy, thick hair.",
      date: "Feb 28, 2026",
      author: "Heritage Expert",
      image: "https://picsum.photos/seed/blog3/800/600"
    }
  ];

  return (
    <div className="pt-40 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl mb-6"
          >
            Eden <span className="text-eden-gold italic">Blog</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-eden-green/70"
          >
            Educational articles about herbs, remedies, and success stories. Empowering you with heritage wisdom.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] rounded-[40px] overflow-hidden mb-8 relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-eden-green-dark/20 group-hover:bg-transparent transition-all" />
              </div>
              <div className="flex items-center gap-6 text-sm text-eden-green/40 mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </div>
              </div>
              <h3 className="text-3xl mb-4 group-hover:text-eden-gold transition-colors leading-tight">{post.title}</h3>
              <p className="text-eden-green/60 mb-6 leading-relaxed">{post.excerpt}</p>
              <button className="text-eden-green font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Read More
                <ArrowRight className="w-5 h-5 text-eden-gold" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
