import { motion } from 'framer-motion';
import { ArrowRight, Cpu, FlaskConical, Rocket } from 'lucide-react';

export default function Hero({ onJoinClub }: { onJoinClub: () => void }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Gradients to match tech vibe */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-vidyut-pink/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-vidyut-blue/20 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-base-card border border-base-border px-3 py-1 rounded-full text-xs font-mono text-gray-400 mb-6">
            <span className="w-2 h-2 rounded-full bg-vidyut-pink animate-pulse" />
            <span>MIT ADT UNIVERSITY'S ELITE INNOVATION CLUB</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
            From <span className="text-transparent bg-clip-text bg-gradient-to-r from-vidyut-pink to-vidyut-saffron">Prototype</span> <br/>
            to Product.
          </h1>
          
          <p className="text-lg text-gray-400 mb-8 max-w-xl">
            Vidyut Veda accelerates student-led engineering into market-ready ventures. We build, fund, and scale the next generation of deep-tech solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#projects" className="bg-white text-black px-6 py-3 rounded-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>
            <button onClick={onJoinClub} className="bg-transparent border border-base-border text-white px-6 py-3 rounded-sm font-semibold hover:bg-base-card transition-colors flex items-center justify-center space-x-2">
              <FlaskConical size={18} />
              <span>Join the Club</span>
            </button>
          </div>
        </motion.div>

        {/* Authentic Club Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative h-[400px] md:h-[500px] grid grid-cols-2 grid-rows-2 gap-4"
        >
          <div className="row-span-2 relative group overflow-hidden border border-base-border rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=800" 
              alt="Hardware Engineering" 
              className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              <span className="text-xs font-mono bg-vidyut-pink text-white px-2 py-1">HARDWARE LAB</span>
            </div>
          </div>
          
          <div className="relative group overflow-hidden border border-base-border rounded-sm">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600" 
              alt="Team Collaboration" 
              className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
            />
          </div>
          
          <div className="relative border border-base-border rounded-sm bg-base-card flex flex-col items-center justify-center p-6 hover:border-vidyut-blue transition-colors group cursor-default">
            <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2 group-hover:text-vidyut-blue transition-colors">50+</div>
            <div className="text-xs text-gray-500 font-mono uppercase tracking-wider text-center">Active Student Innovators</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
