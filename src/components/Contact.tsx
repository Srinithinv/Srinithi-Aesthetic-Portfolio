import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Heart } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ai-pink/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest text-ai-pink uppercase mb-4">Get in Touch</h2>
          <h3 className="text-4xl md:text-5xl font-display text-charcoal">
            Let's Work <span className="text-gradient italic">Together</span>
          </h3>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card p-8 h-full relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-ai-pink/20 rounded-full blur-3xl -z-10"></div>
              <h4 className="text-2xl font-display text-charcoal mb-8 italic">Contact Information</h4>
              
              <div className="space-y-8">
                <div className="flex items-center gap-5 group">
                  <div className="p-4 bg-white/60 border border-white/80 rounded-2xl text-ai-pink shadow-sm group-hover:shadow-glow transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-1">Email</p>
                    <a href="mailto:srinithinv@gmail.com" className="text-charcoal font-bold hover:text-ai-pink transition-colors">
                      srinithinv@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="p-4 bg-white/60 border border-white/80 rounded-2xl text-ai-purple shadow-sm group-hover:shadow-glow-purple transition-all">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-1">Phone</p>
                    <a href="tel:+919080319955" className="text-charcoal font-bold hover:text-ai-purple transition-colors">
                      +91-9080319955
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-5 group">
                  <div className="p-4 bg-white/60 border border-white/80 rounded-2xl text-ai-peach shadow-sm group-hover:shadow-glow transition-all">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-charcoal/50 uppercase tracking-widest mb-1">Location</p>
                    <p className="text-charcoal font-bold">Erode, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 h-full">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold text-charcoal/60 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full bg-white/50 border border-white/60 px-5 py-4 rounded-2xl text-charcoal focus:outline-none focus:ring-2 focus:ring-ai-pink focus:border-transparent transition-all shadow-inner"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-charcoal/60 uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full bg-white/50 border border-white/60 px-5 py-4 rounded-2xl text-charcoal focus:outline-none focus:ring-2 focus:ring-ai-purple focus:border-transparent transition-all shadow-inner"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                <label htmlFor="subject" className="text-xs font-bold text-charcoal/60 uppercase tracking-widest">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  required
                  className="w-full bg-white/50 border border-white/60 px-5 py-4 rounded-2xl text-charcoal focus:outline-none focus:ring-2 focus:ring-ai-peach focus:border-transparent transition-all shadow-inner"
                  placeholder="Project Inquiry"
                />
              </div>
              
              <div className="space-y-2 mb-8">
                <label htmlFor="message" className="text-xs font-bold text-charcoal/60 uppercase tracking-widest">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  required
                  className="w-full bg-white/50 border border-white/60 px-5 py-4 rounded-2xl text-charcoal focus:outline-none focus:ring-2 focus:ring-ai-pink focus:border-transparent transition-all resize-none shadow-inner"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={formState !== 'idle'}
                className="group relative w-full flex items-center justify-center gap-2 px-8 py-5 bg-charcoal text-white rounded-full font-bold overflow-hidden transition-all hover:shadow-glass hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-ai-pink via-ai-purple to-ai-peach opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <div className="relative z-10 flex items-center gap-2">
                  {formState === 'idle' && (
                    <>
                      <span>Send Message</span>
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                  {formState === 'submitting' && <span>Sending...</span>}
                  {formState === 'success' && (
                    <>
                      <span>Message Sent!</span>
                      <Heart size={18} className="text-ai-pink" />
                    </>
                  )}
                </div>
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
