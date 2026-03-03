import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const values = [
  'Professional & Certified Trainers',
  'State-of-the-art Equipment',
  'Motivating Community Environment',
  'Personalized Growth Tracking',
  'Clean & Safe Facilities',
  '24/7 Access for Members',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop"
                alt="Gym Interior"
                className="rounded-none shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-primary -z-0 hidden md:block" />
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Our Story</span>
            <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8">Pushing Limits Since 2012</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              IronPulse Fitness was founded on the belief that everyone has untapped potential. We provide the tools, the guidance, and the atmosphere to help you break through your barriers and achieve the body and mindset you've always wanted.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {values.map((value) => (
                <div key={value} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-bold uppercase tracking-wide">{value}</span>
                </div>
              ))}
            </div>

            <a href="#membership" className="btn-primary">
              Learn More About Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
