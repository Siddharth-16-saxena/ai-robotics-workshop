import React from 'react';
import { Calendar, Clock, Laptop, Tag, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface DetailItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
  glowClass: string;
}

export const Details: React.FC = () => {
  const items: DetailItem[] = [
    {
      icon: <UserCheck className="w-6 h-6 text-primary-light" />,
      label: 'Age Group',
      value: '8–14 Years',
      description: 'Perfect for junior creators and budding scientists.',
      glowClass: 'group-hover:text-primary-light',
    },
    {
      icon: <Clock className="w-6 h-6 text-secondary-light" />,
      label: 'Duration',
      value: '4 Weeks',
      description: 'Highly engaging, structured, and interactive modules.',
      glowClass: 'group-hover:text-secondary-light',
    },
    {
      icon: <Laptop className="w-6 h-6 text-accent-light" />,
      label: 'Mode',
      value: 'Online (Live)',
      description: 'Hands-on live classes with expert mentorship.',
      glowClass: 'group-hover:text-accent-light',
    },
    {
      icon: <Tag className="w-6 h-6 text-emerald-400" />,
      label: 'Fee',
      value: '₹2,999',
      description: 'Inclusive of learning materials & certification.',
      glowClass: 'group-hover:text-emerald-400',
    },
    {
      icon: <Calendar className="w-6 h-6 text-rose-400" />,
      label: 'Start Date',
      value: '15 July 2026',
      description: 'Registrations close by 20 June 2026.',
      glowClass: 'group-hover:text-rose-400',
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <section id="details" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Workshop Quick Overview
          </h2>
          <p className="text-slate-400 text-lg">
            Everything you need to know about the summer workshop modules and sessions.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card-interactive p-6 flex flex-col items-start text-left group"
            >
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl mb-5 group-hover:scale-110 transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">
                {item.label}
              </h3>
              <p className={`text-xl font-extrabold text-white mb-2 transition-colors ${item.glowClass}`}>
                {item.value}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed mt-auto">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
