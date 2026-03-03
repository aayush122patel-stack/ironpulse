import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-80 bg-secondary border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="bg-primary p-4">
              <h4 className="font-black uppercase tracking-widest text-sm">IronPulse Support</h4>
              <p className="text-[10px] text-white/70 uppercase font-bold">Online - Usually responds in 5m</p>
            </div>
            
            <div className="h-80 p-4 overflow-y-auto flex flex-col gap-4">
              <div className="bg-white/5 p-3 rounded-lg text-sm max-w-[80%]">
                Hi there! 👋 How can we help you today?
              </div>
            </div>
            
            <div className="p-4 border-t border-white/10 flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-grow bg-white/5 border border-white/10 px-4 py-2 text-sm outline-none focus:border-primary transition-colors"
              />
              <button className="text-primary hover:text-white transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
