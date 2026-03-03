import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const trainers = [
  {
    name: 'Alex Johnson',
    role: 'Head Trainer',
    specialty: 'Bodybuilding & Strength',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=1974&auto=format&fit=crop',
  },
  {
    name: 'Sarah Miller',
    role: 'Fitness Coach',
    specialty: 'HIIT & Weight Loss',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Marcus Reed',
    role: 'Strength Coach',
    specialty: 'Cross Training & Power',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop',
  },
  {
    name: 'Emma Davis',
    role: 'Yoga Instructor',
    specialty: 'Mobility & Wellness',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop',
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-sm"
          >
            Expert Team
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8">Meet Our Trainers</h2>
          <div className="w-24 h-1.5 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-6">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                  <a href="#" className="w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-black uppercase mb-1 group-hover:text-primary transition-colors">
                  {trainer.name}
                </h3>
                <p className="text-primary text-xs font-black uppercase tracking-widest mb-2">
                  {trainer.role}
                </p>
                <p className="text-gray-500 text-sm font-bold uppercase tracking-tighter italic">
                  {trainer.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
