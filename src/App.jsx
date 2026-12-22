import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientWork from './components/ClientWork';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Projects from './components/Projects';
import SkillsStrip from './components/SkillsStrip';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2E2620]">
      <Navbar />
      <main>
        <Hero />
        <ClientWork />
        <Services />
        <Process />
        <About />
        <Projects />
        <SkillsStrip />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
