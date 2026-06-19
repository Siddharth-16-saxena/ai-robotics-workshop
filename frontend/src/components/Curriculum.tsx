import React from 'react';
import { Orbit, Terminal, ShieldAlert, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

interface WeekDetail {
  week: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  topics: string[];
}

export const Curriculum: React.FC = () => {
  const schedule: WeekDetail[] = [
    {
      week: 'Week 1',
      title: 'Robotics Basics',
      icon: <Orbit className="w-5 h-5 text-primary-light" />,
      description: 'Unlock the foundation of physics, mechanical assemblies, and core circuitry components.',
      topics: ['Intro to Microcontrollers', 'Circuit Wiring & Electronics', 'Motors & Actuators'],
    },
    {
      week: 'Week 2',
      title: 'Intro to AI',
      icon: <Terminal className="w-5 h-5 text-accent-light" />,
      description: 'Integrate software brains into metal. Program basic artificial intelligence models.',
      topics: ['Machine Learning Logic', 'Visual Image Classification', 'Speech Pattern Triggers'],
    },
    {
      week: 'Week 3',
      title: 'Build Projects',
      icon: <ShieldAlert className="w-5 h-5 text-secondary-light" />,
      description: 'Combine robots and code to create self-governing systems that interact with real environments.',
      topics: ['Obstacle Avoidance Logic', 'Autonomous Line Tracking', 'Sensor Output Tuning'],
    },
    {
      week: 'Week 4',
      title: 'Final Showcase',
      icon: <Rocket className="w-5 h-5 text-emerald-400" />,
      description: 'Put it all together! Polish designs, run optimization test audits, and showcase outcomes.',
      topics: ['System Debugging & Testing', 'Final Presentation Polish', 'Live Demo & Peer Assessment'],
    },
  ];

  return (
    <section id="curriculum" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-accent-light mb-4">
            Curriculum Blueprint
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            4-Week Journey Timeline
          </h2>
          <p className="text-slate-400 text-lg">
            A step-by-step practical pathway designed for intuitive and self-paced progress.
          </p>
        </div>

        {/* Timeline Line (Desktop only) */}
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/80 via-secondary/80 to-accent/80 hidden lg:block" />

          {/* Cards Stack */}
          <div className="flex flex-col gap-12 lg:gap-16">
            {schedule.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center w-full ${
                    isEven ? 'lg:justify-start' : 'lg:justify-end'
                  } relative`}
                >
                  {/* Timeline Center Dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-4 border-slate-800 flex items-center justify-center z-20 hidden lg:flex">
                    <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                  </div>

                  {/* Card wrapper */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 80, delay: 0.1 }}
                    className={`w-full lg:w-[45%] glass-card p-8 hover:border-slate-700/80 transition-all group`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-bold text-accent-light uppercase tracking-wider">
                        {item.week}
                      </span>
                      <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-light transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Sub topics bullets */}
                    <div className="border-t border-slate-800/80 pt-4">
                      <h4 className="text-xs uppercase font-semibold text-slate-500 mb-3 tracking-wide">
                        Key Lessons & Milestones
                      </h4>
                      <ul className="flex flex-wrap gap-2">
                        {item.topics.map((topic, i) => (
                          <li
                            key={i}
                            className="text-xs font-semibold text-slate-350 bg-slate-950/60 border border-slate-800/60 py-1.5 px-3 rounded-lg"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
