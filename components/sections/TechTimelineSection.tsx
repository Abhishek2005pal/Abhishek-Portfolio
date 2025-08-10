'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { techTimeline } from '../../data/constants';

export const TechTimelineSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -50 
    },
    visible: {
      opacity: 1,
      x: 0,
    },
  };

  const itemTransition = {
    duration: 0.6,
  };

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Tech <span className="text-primary-600 dark:text-primary-400">Timeline</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            My journey through different technologies and how I built my skills over time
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
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-500 to-purple-500" />

          {techTimeline.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              transition={itemTransition}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-4">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg z-10 border-4 border-white dark:border-gray-800"
                  style={{ backgroundColor: item.color }}
                >
                  <div className="text-2xl text-white">
                    {item.tech === 'HTML & CSS' ? '🌐' :
                     item.tech === 'JavaScript' ? '⚡' :
                     item.tech === 'React' ? '⚛️' :
                     item.tech === 'Node.js' ? '🟢' :
                     item.tech === 'MongoDB' ? '🍃' :
                     '🚀'}
                  </div>
                </div>
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-5/12 ml-24 md:ml-0 ${
                index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
              }`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {/* Year Badge */}
                  <div className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-3">
                    {item.year}
                  </div>

                  {/* Tech Name */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {item.tech}
                  </h3>

                  {/* Phase */}
                  <h4 className="text-lg font-semibold mb-3" style={{ color: item.color }}>
                    {item.phase}
                  </h4>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Progress Indicator */}
                  <div className="mt-4 flex items-center">
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: '100%' } : { width: 0 }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      />
                    </div>
                    <span className="ml-3 text-sm font-medium text-gray-600 dark:text-gray-300">
                      Mastered
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Learning Philosophy */}
        <motion.div
          variants={itemVariants}
          transition={itemTransition}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              My Learning Philosophy
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              I believe in continuous learning and staying updated with the latest technologies. 
              Each step in my journey has built upon the previous one, creating a strong foundation 
              for tackling complex problems and building innovative solutions.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Focus</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Deep understanding over surface knowledge
                </p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🔄</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Practice</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Regular coding and project-based learning
                </p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🌟</div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Innovation</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Always exploring new technologies and trends
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};