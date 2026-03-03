import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: { monthly: 29, yearly: 290 },
    features: [
      { text: 'Access to Gym Floor', included: true },
      { text: 'Locker Room Access', included: true },
      { text: 'Free Wi-Fi', included: true },
      { text: 'Group Classes', included: false },
      { text: 'Personal Trainer', included: false },
      { text: 'Nutrition Plan', included: false },
    ],
    popular: false,
  },
  {
    name: 'Pro',
    price: { monthly: 59, yearly: 590 },
    features: [
      { text: 'Access to Gym Floor', included: true },
      { text: 'Locker Room Access', included: true },
      { text: 'Free Wi-Fi', included: true },
      { text: 'Group Classes', included: true },
      { text: 'Personal Trainer (1/mo)', included: true },
      { text: 'Nutrition Plan', included: false },
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: { monthly: 99, yearly: 990 },
    features: [
      { text: 'Access to Gym Floor', included: true },
      { text: 'Locker Room Access', included: true },
      { text: 'Free Wi-Fi', included: true },
      { text: 'Group Classes', included: true },
      { text: 'Personal Trainer (Unlimited)', included: true },
      { text: 'Nutrition Plan', included: true },
    ],
    popular: false,
  },
];

export default function Membership() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="membership" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.3em] text-sm"
          >
            Pricing Plans
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8">Choose Your Level</h2>
          
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={isYearly ? 'text-gray-500' : 'text-white'}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="w-16 h-8 bg-white/10 rounded-full relative p-1 transition-colors"
            >
              <motion.div
                animate={{ x: isYearly ? 32 : 0 }}
                className="w-6 h-6 bg-primary rounded-full"
              />
            </button>
            <span className={!isYearly ? 'text-gray-500' : 'text-white'}>Yearly (Save 20%)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`glass-card p-6 sm:p-10 relative flex flex-col ${
                plan.popular ? 'border-primary ring-2 ring-primary/20' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-black uppercase tracking-widest px-4 py-1">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-black mb-2 uppercase">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">$</span>
                <span className="text-6xl font-black">
                  {isYearly ? plan.price.yearly : plan.price.monthly}
                </span>
                <span className="text-gray-500 font-bold uppercase tracking-widest text-sm">
                  /{isYearly ? 'yr' : 'mo'}
                </span>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature.text} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-primary" />
                    ) : (
                      <X className="w-5 h-5 text-gray-700" />
                    )}
                    <span className={feature.included ? 'text-white' : 'text-gray-600'}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 font-black uppercase tracking-widest transition-all duration-300 ${
                plan.popular ? 'bg-primary text-white hover:bg-accent' : 'bg-white/10 text-white hover:bg-white/20'
              }`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
