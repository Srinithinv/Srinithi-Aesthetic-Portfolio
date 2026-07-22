import { motion } from 'framer-motion';
import { ExternalLink, Download } from 'lucide-react';

export default function Certificates() {
  const certificates = [
    {
      title: 'The Joy of Computing Using Python – NPTEL',
      issuer: 'NPTEL Online Certification',
      date: 'Completed',
      skills: ['Python', 'Data Manipulation', 'Algorithmic Problem-Solving'],
      image: '/cert_python_aesthetic_1784733493545.jpg',
      link: '/NPTEL_Certificate.pdf',
      isDownload: true
    },
    {
      title: 'Data Structures in C',
      issuer: 'Online Certification',
      date: 'Jan 2026',
      skills: ['C', 'Data Structures', 'Algorithm Complexity'],
      image: '/cert_c_aesthetic_1784733504508.jpg',
      link: 'https://www.mygreatlearning.com/certificate/NITCWTMY?referrer_code=GLBMZAVGV008A'
    },
    {
      title: 'Business Intelligence (BI) Essentials',
      issuer: 'Online Certification',
      date: 'Jan 2025',
      skills: ['Data Exploration', 'Dashboard Design', 'Business Reporting'],
      image: '/cert_bi_aesthetic_1784733514403.jpg',
      link: 'https://coursera.org/verify/IL8M51H9BVWB'
    },
    {
      title: 'Foundations: Data, Data, Everywhere',
      issuer: 'Online Certification',
      date: 'Nov 2024',
      skills: ['Data Analytics Lifecycle', 'Data Ecosystems', 'Analytical Thinking'],
      image: '/cert_bi_aesthetic_1784733514403.jpg', // Reusing BI for Data due to rate limit
      link: 'https://www.coursera.org/account/accomplishments/verify/HTR1U49SQOVY'
    }
  ];

  return (
    <section id="certificates" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-sm font-bold tracking-widest text-ai-purple uppercase mb-4">Credentials</h2>
          <h3 className="text-4xl md:text-5xl font-display text-charcoal">
            Professional <span className="text-gradient italic">Certificates</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card overflow-hidden flex flex-col h-full group !p-2"
            >
              <div className="relative aspect-square overflow-hidden bg-white/80 rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-ai-purple/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              
              <div className="p-5 flex flex-col flex-1 bg-transparent">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-[10px] font-bold text-ai-pink uppercase tracking-widest bg-white shadow-sm border border-white/50 px-3 py-1 rounded-full">{cert.date}</p>
                </div>
                
                <h4 className="text-lg font-display text-charcoal mb-2 leading-tight group-hover:text-ai-purple transition-colors italic">{cert.title}</h4>
                <p className="text-xs text-charcoal/60 font-bold mb-5">{cert.issuer}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                  {cert.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="text-[10px] font-bold text-charcoal/70 bg-white/60 shadow-sm border border-white/80 rounded-full px-3 py-1">
                      {skill}
                    </span>
                  ))}
                </div>
                
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noreferrer"
                  {...(cert.isDownload ? { download: 'NPTEL_Certificate.pdf' } : {})}
                  className="w-full py-3 bg-white/70 hover:bg-white border border-white text-ai-pink hover:text-ai-purple hover:shadow-glow font-bold rounded-full transition-all flex items-center justify-center gap-2 text-sm mt-auto"
                >
                  {cert.isDownload ? <Download size={14} /> : <ExternalLink size={14} />}
                  <span>{cert.isDownload ? 'Download Certificate' : 'View Certificate'}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
