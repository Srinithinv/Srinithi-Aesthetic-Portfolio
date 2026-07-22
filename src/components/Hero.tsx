import { motion } from 'framer-motion';
import { ArrowRight, Github, Sparkles, FileText, Heart } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Hero() {
  const headline = "Engineering Intelligent Software";
  const words = headline.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24" id="home">
      
      {/* Floating UI Elements for depth */}
      <motion.div 
        className="absolute hidden md:flex top-32 right-[10%] glass px-6 py-3 rounded-full items-center gap-3 animate-float"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="w-3 h-3 rounded-full bg-ai-pink shadow-glow"></div>
        <span className="font-medium text-sm text-charcoal">Predictive Analytics</span>
      </motion.div>

      <motion.div 
        className="absolute hidden md:flex bottom-32 left-[10%] glass px-6 py-3 rounded-full items-center gap-3 animate-float-delayed"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
      >
        <div className="w-3 h-3 rounded-full bg-ai-purple shadow-glow-purple"></div>
        <span className="font-medium text-sm text-charcoal">NLP Pipelines</span>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mb-8 flex justify-center items-center gap-2"
          >
            <div className="glass px-5 py-2 rounded-full flex items-center gap-2 border border-ai-pink/20 hover:scale-105 transition-transform cursor-default">
              <Sparkles size={16} className="text-ai-pink animate-pulse" />
              <span className="text-xs font-bold tracking-widest text-ai-pink uppercase">Available for new roles</span>
            </div>
          </motion.div>

          <motion.h1 
            variants={container}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-7xl lg:text-8xl font-display italic text-charcoal leading-tight tracking-tight mb-6 flex flex-wrap justify-center gap-x-4"
          >
            {words.map((word, index) => (
              <motion.span variants={child} key={index} className={word === "Intelligent" ? "text-gradient pr-2" : "pr-2"}>
                {word}
              </motion.span>
            ))}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-charcoal/70 max-w-2xl mx-auto font-medium leading-relaxed mb-12"
          >
            Aspiring AI/ML Engineer & MCA Student building data-driven solutions for real-world problems <Heart size={20} className="inline-block text-ai-peach ml-1 -mt-1 animate-bounce" style={{ animationDuration: '3s' }} />
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6"
          >
            <Magnetic>
              <a href="#projects" className="group relative px-8 py-4 bg-charcoal text-white rounded-full font-bold overflow-hidden transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 w-full sm:w-auto flex items-center justify-center gap-2">
                <div className="absolute inset-0 bg-gradient-to-r from-ai-pink via-ai-purple to-ai-peach opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <span>View Selected Works</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
            
            <Magnetic>
              <a href="https://github.com/Srinithinv" target="_blank" rel="noreferrer" className="group px-8 py-4 glass text-charcoal rounded-full font-bold hover:bg-white/90 transition-all w-full sm:w-auto flex items-center justify-center gap-2 hover:-translate-y-1 border border-white/60 hover:border-white">
                <Github size={18} className="group-hover:text-ai-pink transition-colors" />
                <span>GitHub</span>
              </a>
            </Magnetic>
            
            <Magnetic>
              <a href="/resume.pdf" download="Srinithi_NV_Resume.pdf" className="group px-8 py-4 glass text-charcoal rounded-full font-bold hover:bg-white/90 transition-all w-full sm:w-auto flex items-center justify-center gap-2 hover:-translate-y-1 border border-white/60 hover:border-white">
                <FileText size={18} className="group-hover:text-ai-purple transition-colors" />
                <span>Resume</span>
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
