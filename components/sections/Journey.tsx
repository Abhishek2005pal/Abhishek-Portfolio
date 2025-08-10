'use client';

import { educationJourney } from '@/data/constants';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const JourneyPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    },
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" id="journey">
      {/* Education Timeline Section */}
      <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              My <span className="text-blue-400">Journey</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Building expertise through consistent academic excellence
            </p>
          </motion.div>

          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative max-w-4xl mx-auto"
          >
            {/* Timeline Line */}
            <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 opacity-60" />

            {educationJourney.map((item, index) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative flex items-center justify-center mb-12`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 -translate-y-2 z-20">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-slate-900"
                    style={{ backgroundColor: item.color }}
                  >
                    <div className="text-lg text-white">
                      {item.level === 'Class 10th' ? '📚' :
                       item.level === 'Class 12th' ? '🔬' :
                       '🎓'}
                    </div>
                  </div>
                </div>

                {/* Content Card - Fixed Width for Symmetry */}
                <div className={`w-full max-w-md mx-auto ml-20 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl shadow-xl hover:bg-white/15 transition-all duration-300 h-80 flex flex-col"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl font-bold text-white">
                          {item.level}
                        </span>
                        <span 
                          className="px-2 py-1 rounded-md text-xs font-medium text-white"
                          style={{ backgroundColor: item.color }}
                        >
                          {item.year}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold" style={{ color: item.color }}>
                          {item.percentage}
                        </div>
                      </div>
                    </div>

                    {/* Institution */}
                    <div className="mb-3 flex-shrink-0">
                      <h4 className="text-base font-semibold mb-1" style={{ color: item.color }}>
                        {item.board}
                      </h4>
                      <p className="text-gray-300 text-xs">
                        📍 {item.institution}, {item.location}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-xs leading-relaxed mb-4 flex-grow">
                      {item.description.length > 120 ? item.description.substring(0, 120) + '...' : item.description}
                    </p>

                    {/* Key Subjects - Compact */}
                    <div className="mb-4 flex-shrink-0">
                      <div className="flex flex-wrap gap-1">
                        {item.subjects.slice(0, 3).map((subject, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-white/10 text-gray-200 rounded text-xs font-medium"
                          >
                            {subject}
                          </span>
                        ))}
                        {item.subjects.length > 3 && (
                          <span className="px-2 py-1 bg-white/10 text-gray-200 rounded text-xs">
                            +{item.subjects.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex items-center mt-auto">
                      <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: item.color }}
                          initial={{ width: 0 }}
                          animate={inView ? { 
                            width: item.percentage === 'Pursuing' ? '75%' : 
                                  item.percentage === '91%' ? '91%' : '90.4%' 
                          } : { width: 0 }}
                          transition={{ duration: 1.5, delay: index * 0.3 }}
                        />
                      </div>
                      <span className="ml-3 text-xs font-medium text-gray-300">
                        {item.percentage === 'Pursuing' ? 'In Progress' : 'Completed'}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Compact Philosophy Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-16"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">
                Academic Philosophy
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <div className="text-2xl mb-3">📖</div>
                  <h4 className="font-semibold text-white mb-2">Foundation First</h4>
                  <p className="text-xs text-gray-300">
                    Strong fundamentals in core subjects
                  </p>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <div className="text-2xl mb-3">🎯</div>
                  <h4 className="font-semibold text-white mb-2">Excellence</h4>
                  <p className="text-xs text-gray-300">
                    Maintaining 90%+ throughout journey
                  </p>
                </motion.div>
                
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 bg-white/5 rounded-xl border border-white/10"
                >
                  <div className="text-2xl mb-3">🚀</div>
                  <h4 className="font-semibold text-white mb-2">Growth</h4>
                  <p className="text-xs text-gray-300">
                    Continuous learning and improvement
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default JourneyPage;