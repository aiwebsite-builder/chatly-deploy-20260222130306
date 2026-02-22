import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-10 max-w-7xl mx-auto py-24 md:py-48 px-6 md:px-8 text-center"
    >
      {/* Background radial gradient */}
      <div className="absolute inset-0 -z-10 opacity-30" style={{
        background: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 60%)'
      }}></div>

      <h1 className="text-6xl md:text-8xl font-black text-neutral-100 mb-6 leading-tight tracking-tighter">
        Ship your product,<br />
        <span className="bg-gradient-to-r from-indigo-400 to-purple-500 text-transparent bg-clip-text">faster than ever.</span>
      </h1>
      <p className="text-xl md:text-2xl text-neutral-400 mb-10 leading-relaxed max-w-3xl mx-auto font-light">
        AestheticApp is the modern platform for teams to build, collaborate, and launch stunning products with unparalleled efficiency and elegance.
      </p>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex items-center gap-2 bg-white text-black hover:bg-gray-200 transition-colors rounded-full px-8 py-4 font-semibold text-lg shadow-lg"
      >
        Start Building Now
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </motion.section>
  );
}
