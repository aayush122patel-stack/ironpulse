import React from 'react';
import { Dumbbell, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-8">
              <div className="bg-primary p-1.5 rounded-sm">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-display font-black tracking-tighter">
                IRON<span className="text-primary">PULSE</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              The ultimate fitness destination for those who want to push their limits and achieve greatness. Join our community today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-black uppercase mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Classes', 'Membership', 'Trainers', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-500 hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-black uppercase mb-8">Support</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'FAQ', 'Member Portal', 'Careers'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-black uppercase mb-8">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">Subscribe to get the latest fitness tips and gym news.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 p-4 pr-12 text-sm outline-none focus:border-primary transition-colors"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">
            © 2024 IRONPULSE FITNESS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.2em]">Instagram</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.2em]">Twitter</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-[10px] font-black uppercase tracking-[0.2em]">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
