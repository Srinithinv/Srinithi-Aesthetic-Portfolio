import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: 'AI-Driven Multi-Branch Retail Stock Synchronization System',
      description: 'Engineered an intelligent inventory management platform featuring predictive restocking models and anomaly detection algorithms. Built recommendation mechanisms for optimal inventory routing and integrated ML logic into a Spring Boot and MySQL backend framework. Reduced potential stockouts and system discrepancies through real-time predictive analytics across distributed branches.',
      tags: ['Spring Boot', 'MySQL', 'Predictive Analytics', 'Machine Learning'],
      github: 'https://github.com/Srinithinv/Mini-Project',
      featured: true,
      image: '/project_inventory_aesthetic_1784733454870.jpg'
    },
    {
      title: 'Truth-Lens - Fake News Detection System',
      description: 'Designed and deployed an end-to-end NLP classification pipeline to evaluate media credibility and combat misinformation. Implemented text preprocessing (tokenization, stop-word removal, lemmatization) and feature extraction techniques to train high-accuracy classifiers. Built prediction workflows to evaluate incoming news articles and generate dynamic truthfulness scores.',
      tags: ['Python', 'NLP', 'Classification'],
      github: 'https://github.com/Srinithinv/Fake-news-detection-SIH-',
      featured: false,
      image: '/project_fakenews_aesthetic_1784733467730.jpg'
    },
    {
      title: 'Scienti-QA - Scientific Question Answering System',
      description: 'Built an AI-powered question answering platform for efficient semantic retrieval across complex scientific literature. Optimized text indexing, vector search strategies, and backend processing pipelines to deliver contextual, high-precision answers.',
      tags: ['Vector Search', 'Semantic Retrieval', 'AI Question Answering'],
      github: 'https://github.com/Srinithinv/Scienti-QA',
      featured: false,
      image: '/project_scientiqa_aesthetic_1784733480276.jpg'
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-sm font-bold tracking-widest text-ai-peach uppercase mb-4">Selected Works</h2>
          <h3 className="text-4xl md:text-5xl font-display text-charcoal">
            Featured <span className="text-gradient italic">Projects</span>
          </h3>
        </div>

        <div className="space-y-24">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-12 items-center group`}
            >
              {/* Image Section */}
              <div className="w-full md:w-1/2 relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-ai-pink to-ai-purple opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500 rounded-3xl"></div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-glass border border-white/80 transform group-hover:-translate-y-2 group-hover:rotate-1 transition-all duration-500 p-2 bg-white/40 backdrop-blur-md">
                  <div className="absolute inset-0 bg-gradient-to-tr from-ai-pink/20 to-transparent mix-blend-overlay z-10 transition-opacity group-hover:opacity-0 duration-500 rounded-[1.5rem]"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 rounded-[1.5rem]"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="w-full md:w-1/2 flex flex-col justify-center glass-card p-8 md:p-10 border-white/50 group-hover:border-white/90">
                {project.featured && (
                  <span className="text-xs font-bold tracking-widest text-ai-peach uppercase mb-4 block flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ai-peach"></span> Featured Case Study
                  </span>
                )}
                
                <h4 className="text-2xl md:text-4xl font-display text-charcoal mb-4 leading-tight italic">
                  {project.title}
                </h4>
                
                <p className="text-charcoal/70 mb-6 leading-relaxed font-medium">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-4 py-1.5 bg-white/70 backdrop-blur-sm border border-white text-charcoal text-xs font-bold rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-charcoal text-white rounded-full font-bold overflow-hidden transition-all hover:shadow-glass hover:-translate-y-1 relative group/btn"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-ai-pink via-ai-purple to-ai-peach opacity-0 group-hover/btn:opacity-40 transition-opacity"></div>
                    <span className="relative z-10">View Repository</span>
                    <svg className="relative z-10" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
