import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Zap, Heart, Target, Shield, Users } from 'lucide-react';

const services = [
  {
    title: 'Strength Training',
    desc: 'Build muscle and power with our extensive range of free weights and machines.',
    icon: Dumbbell,
  },
  {
    title: 'HIIT Workouts',
    desc: 'High-intensity interval training to burn fat and improve cardiovascular health.',
    icon: Zap,
  },
  {
    title: 'Yoga & Mobility',
    desc: 'Improve flexibility, balance, and mental clarity with expert-led sessions.',
    icon: Heart,
  },
  {
    title: 'Personal Coaching',
    desc: 'One-on-one sessions tailored to your specific fitness goals and needs.',
    icon: Target,
  },
  {
    title: 'Nutrition Plans',
    desc: 'Customized meal plans to fuel your workouts and optimize your results.',
    icon: Shield,
  },
  {
    title: 'Group Classes',
    desc: 'Join a motivating community and push your limits together in fun classes.',
    icon: Users,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-sm"
          >
            What We Offer
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-6">Premium Services</h2>
          <div className="w-24 h-1.5 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-10 group hover:border-primary/50 transition-all duration-500"
            >
              <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500">
                <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
