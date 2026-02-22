import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CallToAction() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      className="max-w-7xl mx-auto py-24 md:py-32 px-6 md:px-8 text-center"
    >
      <div className="bg-gradient-to-br from-neutral-800 to-neutral-900 border border-neutral-700 rounded-3xl p-10 md:p-16 relative overflow-hidden">
        {/* Subtle background glow/gradient */}
        <div className="absolute inset-0 z-0 opacity-20" style={{
          background: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.1) 0%, transparent 70%)'
        }}></div>

        <h2 className="text-4xl md:text-5xl font-black text-neutral-100 mb-6 leading-tight tracking-tight relative z-10">
          Ready to elevate your workflow?
        </h2>
        <p className="text-xl text-neutral-400 mb-10 leading-relaxed max-w-2xl mx-auto relative z-10">
          Join thousands of innovators who trust AestheticApp to streamline their projects and boost productivity.
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 bg-white text-black hover:bg-gray-200 transition-colors rounded-full px-8 py-4 font-semibold text-lg relative z-10 shadow-lg"
        >
          Get Started Today
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.section>
  );
}
