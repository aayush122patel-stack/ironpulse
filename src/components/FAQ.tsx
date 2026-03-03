import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "What are your opening hours?",
    answer: "We are open 24/7 for our Elite and Pro members. Basic members have access from 5:00 AM to 11:00 PM daily."
  },
  {
    question: "Do you offer personal training?",
    answer: "Yes! We have a team of certified personal trainers ready to help you reach your goals. You can book sessions individually or as part of our Pro and Elite membership plans."
  },
  {
    question: "Can I cancel my membership anytime?",
    answer: "Our monthly plans can be cancelled with 30 days notice. Yearly plans are a commitment for the full term but offer significant savings."
  },
  {
    question: "Is there a joining fee?",
    answer: "We occasionally have promotions with zero joining fees. Standard joining fee is $49, which includes a comprehensive fitness assessment and orientation."
  },
  {
    question: "Do you have parking facilities?",
    answer: "Yes, we offer free secure parking for all members for up to 3 hours per visit."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Got Questions?</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-8">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-white/10 bg-white/5">
                <button
                  onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-lg font-black uppercase tracking-tight">{faq.question}</span>
                  {activeIndex === index ? (
                    <Minus className="w-5 h-5 text-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-primary" />
                  )}
                </button>
                
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
