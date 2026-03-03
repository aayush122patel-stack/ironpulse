import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const transformations = [
  {
    name: 'David Miller',
    story: 'Lost 40lbs in 6 months and gained incredible confidence.',
    before: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Sarah Jenkins',
    story: 'From zero fitness to running marathons. IronPulse changed my life.',
    before: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop',
  },
];

const testimonials = [
  {
    text: "The atmosphere here is unmatched. The trainers truly care about your progress and push you to be your best every single day.",
    author: "Jason Statham",
    role: "Member for 2 years",
  },
  {
    text: "I've tried many gyms, but IronPulse is different. The community is supportive, and the equipment is top-notch.",
    author: "Emily Blunt",
    role: "Member for 1 year",
  },
];

export default function Transformations() {
  return (
    <section id="transformations" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Transformations */}
          <div>
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-12">Real Results</h2>
            
            <div className="space-y-12">
              {transformations.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 flex flex-col sm:flex-row gap-6 items-center"
                >
                  <div className="flex gap-2">
                    <div className="relative">
                      <img src={item.before} alt="Before" className="w-32 h-40 object-cover grayscale" referrerPolicy="no-referrer" />
                      <div className="absolute top-2 left-2 bg-black/80 text-[8px] font-black uppercase px-2 py-0.5">Before</div>
                    </div>
                    <div className="relative">
                      <img src={item.after} alt="After" className="w-32 h-40 object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute top-2 left-2 bg-primary text-[8px] font-black uppercase px-2 py-0.5">After</div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase mb-2">{item.name}</h3>
                    <p className="text-gray-400 text-sm italic">"{item.story}"</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="flex flex-col justify-center">
            <div className="space-y-8">
              {testimonials.map((t, index) => (
                <motion.div
                  key={t.author}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-12"
                >
                  <Quote className="absolute top-0 left-0 w-8 h-8 text-primary opacity-50" />
                  <p className="text-2xl font-display italic leading-relaxed mb-6">
                    {t.text}
                  </p>
                  <div>
                    <h4 className="text-lg font-black uppercase">{t.author}</h4>
                    <p className="text-primary text-xs font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="mt-12 p-8 border-2 border-primary/30 bg-primary/5"
            >
              <h3 className="text-2xl font-black uppercase mb-4">Ready to start your story?</h3>
              <a href="#membership" className="btn-primary">Join the community</a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
