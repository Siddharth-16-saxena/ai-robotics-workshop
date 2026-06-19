import React from 'react';
import { Cpu, Terminal, Eye, Trophy, Lightbulb, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';

interface OutcomeItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const Outcomes: React.FC = () => {
  const outcomes: OutcomeItem[] = [
    {
      icon: <Cpu className="w-6 h-6 text-primary-light" />,
      title: 'Build Robotics Projects',
      description: 'Design, assemble, and wire actual robotic systems using simulate tools and physical concepts.',
    },
    {
      icon: <Terminal className="w-6 h-6 text-accent-light" />,
      title: 'Learn AI Fundamentals',
      description: 'Understand machine learning models, training concepts, and how computers recognize voices or objects.',
    },
    {
      icon: <Workflow className="w-6 h-6 text-secondary-light" />,
      title: 'Understand Automation',
      description: 'Explore sensor integration and automate robotic movements via simple logical flow programming.',
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-amber-400" />,
      title: 'Improve Problem Solving',
      description: 'Develop structured logic and computational thinking skills via hands-on code writing.',
    },
    {
      icon: <Eye className="w-6 h-6 text-teal-400" />,
      title: 'Computer Vision Basics',
      description: 'Enable robots to track colors, read signs, and follow paths using simulated visual modules.',
    },
    {
      icon: <Trophy className="w-6 h-6 text-emerald-400" />,
      title: 'Present Final Mini Project',
      description: 'Demonstrate custom robotic scripts and AI configurations in front of global workshop peers.',
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <section id="benefits" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-accent-light mb-4"
          >
            What Kids Will Achieve
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Transformative Learning Outcomes
          </h2>
          <p className="text-slate-400 text-lg">
            Empower your child with critical, future-proof science and technology competencies.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {outcomes.map((outcome, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card-interactive p-8 flex items-start gap-5 relative group"
            >
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-slate-100 flex-shrink-0 group-hover:bg-slate-850 group-hover:border-slate-700 transition-colors">
                {outcome.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-light transition-colors">
                  {outcome.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
