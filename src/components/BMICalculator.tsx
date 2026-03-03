import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator } from 'lucide-react';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const bmiValue = w / (h * h);
      setBmi(parseFloat(bmiValue.toFixed(1)));

      if (bmiValue < 18.5) setMessage('Underweight');
      else if (bmiValue < 25) setMessage('Normal weight');
      else if (bmiValue < 30) setMessage('Overweight');
      else setMessage('Obese');
    }
  };

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="glass-card overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Health Tools</span>
              <h2 className="text-4xl md:text-5xl font-black mt-4 mb-8">Calculate Your BMI</h2>
              <p className="text-gray-400 mb-10 leading-relaxed">
                The Body Mass Index (BMI) is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults.
              </p>

              <form onSubmit={calculateBMI} className="grid sm:grid-cols-2 gap-6 mb-10">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none transition-colors"
                    placeholder="e.g. 75"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest mb-2">Height (cm)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none transition-colors"
                    placeholder="e.g. 180"
                  />
                </div>
                <button type="submit" className="sm:col-span-2 btn-primary flex items-center justify-center gap-2">
                  Calculate Now <Calculator className="w-5 h-5" />
                </button>
              </form>

              {bmi && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-primary/10 border border-primary/20 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-primary mb-1">Your BMI</p>
                    <p className="text-4xl font-black">{bmi}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">Status</p>
                    <p className="text-xl font-black uppercase">{message}</p>
                  </div>
                </motion.div>
              )}
            </div>
            
            <div className="lg:w-1/2 relative min-h-[400px]">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                alt="Fitness"
                className="absolute inset-0 w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
