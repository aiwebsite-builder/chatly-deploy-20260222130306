import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
      className="max-w-7xl mx-auto py-16 px-6 md:px-8 border-t border-white/5 text-center text-sm text-neutral-500"
    >
      <p>&copy; {new Date().getFullYear()} AestheticApp, Inc. All rights reserved.</p>
    </motion.footer>
  );
}
