import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-12 overflow-hidden">
      <div className="absolute inset-0 bg-charcoal rounded-t-[3rem] shadow-[0_-20px_40px_-15px_rgba(244,114,182,0.15)]"></div>
      
      <div className="container mx-auto px-6 max-w-6xl relative z-10 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <a href="#" className="text-2xl font-display text-white tracking-tight block mb-2 italic">
              Srinithi<span className="text-ai-pink">.</span>
            </a>
            <p className="text-sm font-medium text-white/60">
              Aspiring AI/ML Engineer & MCA Student.
            </p>
          </div>
          
          <div className="text-sm font-medium text-white/50 flex items-center gap-1">
            Made with <Heart size={14} className="text-ai-pink fill-ai-pink" /> and passion. &copy; {new Date().getFullYear()}
          </div>
          
        </div>
      </div>
    </footer>
  );
}
