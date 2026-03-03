import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import Membership from './components/Membership';
import Classes from './components/Classes';
import Trainers from './components/Trainers';
import Transformations from './components/Transformations';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BMICalculator from './components/BMICalculator';
import ChatWidget from './components/ChatWidget';
import FAQ from './components/FAQ';
import LoginModal from './components/LoginModal';

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Classes />
        <Membership />
        <BMICalculator />
        <Trainers />
        <Transformations />
        <FAQ />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
