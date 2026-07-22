import { motion } from 'framer-motion';

export default function Roadmap() {
  const stages = [
    {
      title: 'Programming Foundation',
      items: ['Python Data Structures', 'Java Object-Oriented Programming', 'Algorithm Optimization']
    },
    {
      title: 'Backend & APIs',
      items: ['FastAPI RESTful Services', 'Node.js/Express Architecture', 'Authentication (OAuth2/JWT)']
    },
    {
      title: 'Database Management',
      items: ['Relational DBs (PostgreSQL/MySQL)', 'NoSQL (MongoDB)', 'Vector Databases (Pinecone/Chroma)']
    },
    {
      title: 'AI & Machine Learning',
      items: ['Scikit-Learn & Pandas Data Preprocessing', 'TensorFlow/PyTorch Fundamentals', 'NLP Pipelines']
    },
    {
      title: 'Advanced AI & LLMs',
      items: ['Prompt Engineering & Fine-tuning', 'RAG (Retrieval-Augmented Generation)', 'AI Agents & LangChain']
    },
    {
      title: 'Deployment & MLOps',
      items: ['Docker Containerization', 'CI/CD Pipelines (GitHub Actions)', 'Cloud Deployment (AWS/Vercel)']
    }
  ];

  return (
    <section id="roadmap" className="py-20 relative">
      <div className="text-center mb-16">
        <h2 className="text-sm font-semibold tracking-wider text-primary-600 uppercase mb-3">Journey</h2>
        <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
          AI Developer <span className="text-gradient">Roadmap</span>
        </h3>
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Timeline Line */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-ai-blue via-ai-purple to-ai-cyan md:-translate-x-1/2 opacity-30"></div>

        <div className="space-y-12">
          {stages.map((stage, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Timeline Dot */}
              <div className="absolute left-[20px] md:left-1/2 top-6 w-4 h-4 rounded-full bg-white border-4 border-ai-purple shadow-md transform -translate-x-1/2 -translate-y-1/2 z-10"></div>
              
              {/* Content Box */}
              <div className="w-full md:w-1/2 pl-12 md:pl-0">
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                  className={`glass-card p-6 ${idx % 2 === 0 ? 'md:ml-12' : 'md:mr-12'}`}
                >
                  <span className="text-xs font-bold text-slate-400 mb-2 block tracking-wider">PHASE 0{idx + 1}</span>
                  <h4 className="text-xl font-bold text-slate-900 mb-4">{stage.title}</h4>
                  <ul className="space-y-2">
                    {stage.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-ai-cyan mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
