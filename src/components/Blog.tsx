import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const posts = [
  {
    title: '10 Tips for Maximum Muscle Growth',
    excerpt: 'Learn the fundamental principles of hypertrophy and how to optimize your training.',
    date: 'Oct 12, 2023',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    tag: 'Training',
  },
  {
    title: 'The Ultimate Pre-Workout Nutrition Guide',
    excerpt: 'What you eat before your workout can make or break your performance. Here is what to focus on.',
    date: 'Oct 08, 2023',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop',
    tag: 'Nutrition',
  },
  {
    title: 'How to Stay Motivated During Winter',
    excerpt: 'Cold weather and dark days can kill your motivation. Here is how to stay on track.',
    date: 'Oct 05, 2023',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop',
    tag: 'Lifestyle',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Latest News</span>
            <h2 className="text-4xl md:text-6xl font-black mt-4">Fitness Blog</h2>
          </div>
          <a href="#" className="text-primary font-black uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            View All Posts <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-video mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1">
                  {post.tag}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">
                <Calendar className="w-4 h-4" />
                {post.date}
              </div>
              
              <h3 className="text-2xl font-black uppercase mb-4 group-hover:text-primary transition-colors leading-tight">
                {post.title}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {post.excerpt}
              </p>
              
              <div className="w-12 h-1 bg-primary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
