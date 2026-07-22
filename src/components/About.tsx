import { motion } from 'framer-motion';
import { Terminal, BrainCircuit, Server, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm font-bold tracking-widest text-ai-pink uppercase mb-4 flex items-center gap-2">
                <Sparkles size={16} /> About Me
              </h2>
              <h3 className="text-4xl md:text-5xl font-display text-charcoal mb-6 leading-tight">
                Professional <span className="text-gradient italic">Summary</span>
              </h3>
              <p className="text-lg text-charcoal/80 font-medium leading-relaxed mb-6">
                Driven MCA student and aspiring AI/ML Engineer with strong expertise in machine learning algorithms, Natural Language Processing (NLP), and predictive analytics. 
              </p>
              <p className="text-lg text-charcoal/80 font-medium leading-relaxed mb-6">
                Skilled in designing end-to-end ML workflows, feature engineering, and integrating intelligent models into scalable backend services using Python. 
              </p>
              <p className="text-lg text-charcoal/80 font-medium leading-relaxed">
                Demonstrated ability to build data-driven solutions for real-world problems with a focus on model accuracy, scalability, and clean system architecture.
              </p>
            </motion.div>
            
            <motion.div 
              className="pt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex flex-wrap gap-2">
                {['Machine Learning', 'NLP', 'Predictive Analytics', 'Python Backend', 'System Architecture'].map((val, i) => (
                  <motion.span 
                    key={i} 
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 glass-card text-charcoal text-sm font-bold shadow-sm rounded-full cursor-default"
                  >
                    {val}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="flex-1 w-full perspective-[1000px]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <TiltCard className="group h-full">
                <div className="glass-card p-10 relative overflow-hidden h-full">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-ai-pink/20 rounded-full blur-3xl -z-10 group-hover:bg-ai-pink/30 transition-colors duration-500 transform group-hover:scale-110"></div>
                  
                  <h4 className="text-3xl font-display text-charcoal mb-8 italic">Current Focus</h4>
                  
                  <ul className="space-y-8">
                    <li className="flex items-start gap-5">
                      <div className="p-3 bg-white/60 text-ai-pink rounded-2xl shadow-sm backdrop-blur-sm border border-white/80 group-hover:scale-110 transition-transform duration-300">
                        <BrainCircuit size={24} />
                      </div>
                      <div>
                        <h5 className="font-bold text-charcoal mb-1 group-hover:text-ai-pink transition-colors">ML Workflows</h5>
                        <p className="text-charcoal/70 font-medium text-sm">Building end-to-end machine learning pipelines and models.</p>
                      </div>
                    </li>
                    
                    <li className="flex items-start gap-5">
                      <div className="p-3 bg-white/60 text-ai-purple rounded-2xl shadow-sm backdrop-blur-sm border border-white/80 group-hover:scale-110 transition-transform duration-300 delay-75">
                        <Server size={24} />
                      </div>
                      <div>
                        <h5 className="font-bold text-charcoal mb-1 group-hover:text-ai-purple transition-colors">Backend Architecture</h5>
                        <p className="text-charcoal/70 font-medium text-sm">Developing scalable Python backend services for AI models.</p>
                      </div>
                    </li>
                    
                    <li className="flex items-start gap-5">
                      <div className="p-3 bg-white/60 text-ai-peach rounded-2xl shadow-sm backdrop-blur-sm border border-white/80 group-hover:scale-110 transition-transform duration-300 delay-150">
                        <Terminal size={24} />
                      </div>
                      <div>
                        <h5 className="font-bold text-charcoal mb-1 group-hover:text-ai-peach transition-colors">Advanced NLP</h5>
                        <p className="text-charcoal/70 font-medium text-sm">Natural Language Processing and LLM integration.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
