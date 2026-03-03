import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden flex items-center py-20 md:py-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Training"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block bg-primary px-4 py-1 text-xs font-black uppercase tracking-[0.3em] mb-6"
          >
            Elite Fitness Club
          </motion.span>
          
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-[1] sm:leading-[0.9] mb-8">
            Unleash Your <span className="text-primary">Strength.</span><br />
            Transform Your <span className="text-primary">Life.</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-10 max-w-xl font-medium leading-relaxed">
            Push your limits with state-of-the-art equipment, world-class trainers, and a community that drives you to be your best self.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#membership" className="btn-primary flex items-center justify-center gap-2 group">
              Join Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="btn-outline flex items-center justify-center gap-2 group">
              Book a Free Trial
              <Play className="w-4 h-4 fill-current" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
