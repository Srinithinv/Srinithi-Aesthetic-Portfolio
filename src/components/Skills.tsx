import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

type SkillCategory = {
  title: string;
  skills: { name: string; level: number }[];
};

export default function Skills() {
  const categories: SkillCategory[] = [
    {
      title: 'Languages',
      skills: [
        { name: 'Python', level: 95 },
        { name: 'SQL', level: 85 },
        { name: 'HTML/CSS', level: 90 },
      ]
    },
    {
      title: 'Machine Learning & AI',
      skills: [
        { name: 'Supervised/Unsupervised Learning', level: 90 },
        { name: 'NLP', level: 85 },
        { name: 'Recommendation Systems', level: 80 },
        { name: 'Anomaly Detection', level: 85 },
        { name: 'Predictive Analytics', level: 85 },
        { name: 'Feature Engineering', level: 90 },
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'Pandas', level: 95 },
        { name: 'NumPy', level: 90 },
        { name: 'NLTK', level: 85 },
      ]
    },
    {
      title: 'Developer Tools & MLOps',
      skills: [
        { name: 'GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Android Studio', level: 75 },
        { name: 'Figma', level: 70 },
        { name: 'Jupyter Notebooks', level: 95 },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-ai-purple uppercase mb-4">Technical Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display text-charcoal">
            Tools & <span className="text-gradient italic">Technologies</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 perspective-[1000px]">
          {categories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <TiltCard className="h-full">
                <div className="glass-card p-8 group h-full transform transition-transform duration-300">
                  <h4 className="text-3xl font-display text-charcoal mb-6 pb-4 border-b border-charcoal/10 italic">
                    {category.title}
                  </h4>
                  
                  <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-6"
                  >
                    {category.skills.map((skill, sIdx) => (
                      <motion.div variants={itemVariants} key={sIdx} className="w-full">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-bold text-charcoal/80 group-hover:text-charcoal transition-colors">
                            {skill.name}
                          </span>
                          <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5 + (sIdx * 0.1) }}
                            className="text-xs font-bold text-ai-pink"
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="w-full h-2.5 bg-white/60 rounded-full overflow-hidden shadow-inner border border-white/50">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.2 + (sIdx * 0.1), ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-ai-pink via-ai-purple to-ai-peach rounded-full relative"
                          >
                            <div className="absolute inset-0 bg-white/20"></div>
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
