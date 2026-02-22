import { motion } from 'framer-motion';
import { Feather, Zap, Bell, Grid, Settings, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Feather,
    title: "Intuitive Design",
    description: "Experience a beautifully crafted interface that simplifies complex tasks, making your work flow effortlessly.",
  },
  {
    icon: Zap,
    title: "Blazing Fast Performance",
    description: "Built for speed and efficiency, our platform ensures your operations run smoothly without any lag.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Stay ahead with real-time, intelligent alerts tailored to your projects and preferences.",
  },
  {
    icon: Grid,
    title: "Flexible Workspaces",
    description: "Customize your environment to match your unique workflow, enhancing productivity and organization.",
  },
  {
    icon: Settings,
    title: "Advanced Customization",
    description: "Tailor every aspect of your experience with powerful and easy-to-use customization options.",
  },
  {
    icon: TrendingUp,
    title: "Insightful Analytics",
    description: "Gain deeper understanding with comprehensive data and visual reports to guide your decisions.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Features() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-7xl mx-auto py-24 md:py-32 px-6 md:px-8"
    >
      <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-neutral-500 mb-4 text-center">
        Features
      </h2>
      <p className="text-4xl md:text-5xl font-black text-neutral-100 mb-16 text-center leading-tight tracking-tight">
        Designed for serious productivity
      </p>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-8 flex flex-col items-start text-left hover:border-indigo-500/50 transition-colors duration-300"
          >
            <div className="p-3 bg-indigo-500/10 rounded-full mb-6">
              <feature.icon className="w-7 h-7 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-neutral-200 mb-3">
              {feature.title}
            </h3>
            <p className="text-base text-neutral-400 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
