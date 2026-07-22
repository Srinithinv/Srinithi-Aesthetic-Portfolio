import { useRef } from 'react';
import Lenis from '@studio-freight/react-lenis';
import { useScroll, useTransform, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax effects for ambient orbs
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 800]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -800]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 1]);

  return (
    <Lenis root>
      <div ref={containerRef} className="min-h-screen font-sans relative overflow-x-hidden selection:bg-ai-pink/20">
        <CustomCursor />
        
        {/* Animated Background Orbs with Parallax */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <motion.div 
            className="bg-ambient-1 animate-pulse-slow" 
            style={{ y: y1, opacity }}
          ></motion.div>
          <motion.div 
            className="bg-ambient-2 animate-pulse-slow" 
            style={{ y: y2, opacity, animationDelay: '4s' }}
          ></motion.div>
        </div>

        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>
    </Lenis>
  );
}

export default App;
