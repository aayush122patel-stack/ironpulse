import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, User } from 'lucide-react';

const classes = [
  {
    title: 'Strength Training',
    desc: 'Build raw power and muscle mass with our expert-led weightlifting sessions.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=2070&auto=format&fit=crop',
    category: 'Strength',
    schedule: 'Mon, Wed, Fri - 8:00 AM',
    trainer: 'Alex Johnson',
  },
  {
    title: 'HIIT Cardio',
    desc: 'Burn maximum calories in minimum time with high-intensity interval training.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    category: 'Cardio',
    schedule: 'Tue, Thu - 6:00 PM',
    trainer: 'Sarah Miller',
  },
  {
    title: 'Yoga Flow',
    desc: 'Find your balance and improve flexibility in our calming yoga sessions.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020&auto=format&fit=crop',
    category: 'Mind & Body',
    schedule: 'Mon, Wed - 7:00 AM',
    trainer: 'Emma Davis',
  },
  {
    title: 'Cross Training',
    desc: 'Functional fitness that prepares you for any physical challenge.',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop',
    category: 'Strength',
    schedule: 'Sat - 10:00 AM',
    trainer: 'Marcus Reed',
  },
  {
    title: 'Boxing Basics',
    desc: 'Learn the fundamentals of boxing while getting an incredible workout.',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=2070&auto=format&fit=crop',
    category: 'Combat',
    schedule: 'Fri - 5:00 PM',
    trainer: 'John Wick',
  },
  {
    title: 'Core Blast',
    desc: 'Targeted exercises to strengthen your midsection and improve stability.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop',
    category: 'Strength',
    schedule: 'Tue, Thu - 12:00 PM',
    trainer: 'Lisa Brown',
  },
];

const categories = ['All', 'Strength', 'Cardio', 'Mind & Body', 'Combat'];

export default function Classes() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredClasses = activeCategory === 'All' 
    ? classes 
    : classes.filter(c => c.category === activeCategory);

  return (
    <section id="classes" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Our Schedule</span>
            <h2 className="text-4xl md:text-6xl font-black mt-4">Training Classes</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat ? 'bg-primary text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClasses.map((item, index) => (
            <motion.div
              key={item.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden aspect-[4/5]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 w-fit mb-4">
                  {item.category}
                </span>
                <h3 className="text-3xl font-black mb-4 uppercase">{item.title}</h3>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.desc}
                </p>
                
                <div className="flex flex-col gap-2 mb-8">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                    <Clock className="w-4 h-4" />
                    {item.schedule}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                    <User className="w-4 h-4" />
                    {item.trainer}
                  </div>
                </div>
                
                <button className="btn-primary py-3 text-xs w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Book Class
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
