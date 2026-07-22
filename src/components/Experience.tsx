import { motion } from 'framer-motion';
import { Briefcase, Sparkles } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Frontend Developer',
      company: 'Tech Company',
      date: 'Jul 2023 - Aug 2024',
      description: 'Developed responsive web applications and interactive UI components, streamlining frontend integration with backend services. Collaborated with cross-functional technical teams to build performant web interfaces and optimize application scalability. Applied software engineering best practices to enhance user experience, state management, and API responsiveness.'
    }
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-sm font-bold tracking-widest text-ai-peach uppercase mb-4">Career</h2>
          <h3 className="text-4xl md:text-5xl font-display text-charcoal">
            Professional <span className="text-gradient italic">Experience</span>
          </h3>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card p-8 md:p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-ai-pink via-ai-purple to-ai-peach opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Sparkles className="absolute top-6 right-6 text-ai-pink/20 group-hover:text-ai-pink/40 transition-colors" size={40} />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
                <div>
                  <h4 className="text-2xl font-display text-charcoal italic">{exp.role}</h4>
                  <div className="flex items-center gap-2 mt-2">
                    <Briefcase size={16} className="text-ai-purple" />
                    <span className="text-lg font-bold text-charcoal/80">{exp.company}</span>
                  </div>
                </div>
                
                <div className="bg-white/60 border border-white/80 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-bold text-ai-pink w-fit shadow-sm">
                  {exp.date}
                </div>
              </div>
              
              <p className="text-charcoal/70 leading-relaxed font-medium relative z-10">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
