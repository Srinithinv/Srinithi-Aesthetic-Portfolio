import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certificates' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6 flex justify-center">
        
        <nav className={`flex items-center justify-between px-8 py-3 rounded-full transition-all duration-500 ${scrolled ? 'glass w-full max-w-5xl shadow-glass' : 'w-full'}`}>
          <Magnetic>
            <a href="#" className="text-2xl font-display font-bold tracking-tight flex items-center gap-1">
              <Sparkles size={20} className="text-ai-pink" />
              Srinithi<span className="text-ai-pink">.</span>
            </a>
          </Magnetic>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex items-center space-x-6 text-sm font-bold text-charcoal/70">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Magnetic>
                    <a href={link.href} className="relative group px-2 py-1">
                      <span className="group-hover:text-ai-pink transition-colors">{link.name}</span>
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-ai-pink to-ai-purple transition-all duration-300 group-hover:w-full rounded-full"></span>
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
            <div className="h-4 w-px bg-charcoal/10"></div>
            <div className="flex items-center space-x-4">
              <Magnetic>
                <a href="https://github.com/Srinithinv" target="_blank" rel="noreferrer" className="text-charcoal/60 hover:text-ai-pink transition-colors hover:scale-110 transform block p-1">
                  <Github size={20} />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="https://www.linkedin.com/in/srinithi-nv/" target="_blank" rel="noreferrer" className="text-charcoal/60 hover:text-ai-purple transition-colors hover:scale-110 transform block p-1">
                  <Linkedin size={20} />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="mailto:srinithinv@gmail.com" className="text-charcoal/60 hover:text-ai-peach transition-colors hover:scale-110 transform block p-1">
                  <Mail size={20} />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-charcoal hover:bg-white/50 p-2 rounded-full transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 mt-2 glass p-6 lg:hidden flex flex-col space-y-4 rounded-3xl shadow-xl border border-white/50"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-bold text-charcoal hover:text-ai-pink transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
