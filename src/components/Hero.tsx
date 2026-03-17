import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export default function Hero({ onStart }: HeroProps) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-16 py-12 lg:py-20">
      <div className="flex-1 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
            Elevate Your Space
          </span>
        </motion.div>
        <motion.h1 
          className="text-6xl lg:text-7xl font-serif text-stone-900 leading-[1.1] mb-8 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Reimagine your <br />
          <span className="italic">interior world.</span>
        </motion.h1>
        <motion.p 
          className="text-lg text-stone-600 mb-12 max-w-lg leading-relaxed font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Experience the future of interior design. Our AI-driven platform analyzes your room's architecture and curates bespoke design concepts in seconds.
        </motion.p>
        <motion.button
          onClick={onStart}
          className="group flex items-center gap-4 px-8 py-4 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-full transition-all hover:pr-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span className="tracking-wide">Start Designing</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      <motion.div 
        className="flex-1 w-full max-w-2xl relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        <div className="relative rounded-t-full overflow-hidden bg-stone-200 aspect-[4/5] shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop" 
            alt="Luxurious Interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="absolute bottom-8 left-8 right-8">
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg">
              <p className="text-xs font-semibold tracking-widest text-stone-500 uppercase mb-2">Featured Style</p>
              <p className="font-serif text-2xl text-stone-900">Modern Organic</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
