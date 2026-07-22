import { motion } from 'framer-motion';
import { GraduationCap, Star } from 'lucide-react';

export default function Education() {
  const educations = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'K.S.Rangasamy College of Technology, Tamil Nadu',
      date: '2025 - Present'
    },
    {
      degree: 'Bachelor of Computer Science',
      institution: 'Kongu Arts and Science College, Tamil Nadu',
      date: '2020 - 2023'
    }
  ];

  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-sm font-bold tracking-widest text-ai-purple uppercase mb-4">Academic Background</h2>
          <h3 className="text-4xl md:text-5xl font-display text-charcoal">
            <span className="text-gradient italic">Education</span>
          </h3>
        </div>

        <div className="space-y-12">
          {educations.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="glass-card p-8 md:p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-ai-peach via-ai-pink to-ai-purple opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Star className="absolute bottom-6 right-8 text-ai-purple/10 group-hover:text-ai-purple/30 transition-colors" size={60} />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                <div>
                  <h4 className="text-xl md:text-2xl font-display text-charcoal mb-2 italic">{edu.degree}</h4>
                  <div className="flex items-center gap-2 mt-2">
                    <GraduationCap size={18} className="text-ai-purple" />
                    <span className="text-lg font-bold text-charcoal/80">{edu.institution}</span>
                  </div>
                </div>
                
                <div className="bg-white/60 border border-white/80 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-bold text-ai-purple w-fit shadow-sm">
                  {edu.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
