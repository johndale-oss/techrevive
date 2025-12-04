import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Comparison } from './components/Comparison';
import { Stats } from './components/Stats';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Konami } from './components/Konami';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { MessageCircle } from 'lucide-react';

function App() {
  return (
    <main className="bg-cyber-black min-h-screen text-gray-200 selection:bg-cyber-neon selection:text-black">
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Process />
      <Comparison />
      <FAQ />
      <Contact />
      <Footer />
      <Konami />

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-400 text-white p-4 rounded-full shadow-[0_0_20px_rgba(34,197,94,0.5)] transition-all hover:scale-110 flex items-center justify-center"
        aria-label="Fale conosco no WhatsApp"
        data-cursor="hover"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </main>
  );
}

export default App;