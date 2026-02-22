import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6 md:px-8">
        {/* Logo or Brand Name */}
        <div className="text-2xl font-bold text-neutral-100 flex items-center">
          <span className="bg-gradient-to-r from-indigo-400 to-purple-500 text-transparent bg-clip-text">Aesthetic</span>App
        </div>

        {/* Navigation - could expand with more links */}
        <nav className="hidden md:flex items-center space-x-6 text-neutral-400 text-sm">
          <a className="hover:text-neutral-200 transition-colors cursor-pointer">Features</a>
          <a className="hover:text-neutral-200 transition-colors cursor-pointer">Pricing</a>
          <a className="hover:text-neutral-200 transition-colors cursor-pointer">About Us</a>
        </nav>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-1 text-white text-sm font-medium bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-colors"
        >
          Sign In
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.header>
  );
}
