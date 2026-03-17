import { motion } from 'motion/react';
import { Sparkles, Home, PenTool, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-6xl mx-auto py-16 px-4 md:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-6xl font-serif font-light text-stone-900 mb-6">Our Philosophy</h1>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto font-light leading-relaxed">
          At Virtual Architecture, we believe that every space holds the potential for extraordinary beauty. 
          By combining timeless design principles with cutting-edge artificial intelligence, we empower you 
          to visualize the perfect transformation for your home.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop" 
            alt="Elegant Interior" 
            className="w-full h-[600px] object-cover rounded-t-full"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-10"
        >
          <div>
            <h2 className="text-3xl font-serif text-stone-900 mb-4">The Intersection of Art & AI</h2>
            <p className="text-stone-600 font-light leading-relaxed">
              Our platform analyzes the structural integrity of your room—walls, windows, and architectural nuances—and 
              reimagines it through the lens of world-class interior design styles. Whether you seek the calm of minimalism 
              or the grandeur of luxury, our AI curates a bespoke visual concept just for you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center text-stone-800">
                <Home className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl">Spatial Awareness</h3>
              <p className="text-sm text-stone-500 font-light">Respecting your room's original architecture.</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center text-stone-800">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl">AI Precision</h3>
              <p className="text-sm text-stone-500 font-light">Generating photorealistic design concepts.</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center text-stone-800">
                <PenTool className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl">Curated Styles</h3>
              <p className="text-sm text-stone-500 font-light">From modern industrial to classic luxury.</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center text-stone-800">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl">Actionable Insights</h3>
              <p className="text-sm text-stone-500 font-light">Detailed recommendations for furniture and decor.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
