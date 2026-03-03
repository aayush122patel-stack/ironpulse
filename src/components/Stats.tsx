import React from 'react';
import { motion } from 'motion/react';
import { Users, Trophy, Clock, Zap } from 'lucide-react';

const stats = [
  { label: 'Active Members', value: '500+', icon: Users },
  { label: 'Expert Trainers', value: '20+', icon: Trophy },
  { label: 'Years Experience', value: '12+', icon: Clock },
  { label: 'Weekly Classes', value: '45+', icon: Zap },
];

export default function Stats() {
  return (
    <section className="bg-secondary py-20 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-white/5 rounded-full mb-4 group-hover:bg-primary transition-colors duration-500">
                <stat.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <div className="text-4xl md:text-5xl font-black mb-2 font-display">{stat.value}</div>
              <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
