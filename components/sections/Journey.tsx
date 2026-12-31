'use client';

import { educationJourney } from '@/data/constants';
import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const journeyIcons = [BookOpen, Award, GraduationCap];

const JourneyPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="journey"
      className="ambient-background relative overflow-hidden bg-slate-950 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(8,145,178,0.12),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.55 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Education
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            My <span className="text-cyan-300">Journey</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            The milestones that shaped my foundation in computer science and software engineering.
          </p>
        </motion.header>

        <div ref={ref} className="relative">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: inView ? 1 : 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute bottom-6 left-5 top-6 w-px origin-top bg-gradient-to-b from-cyan-300 via-sky-400 to-emerald-300 md:left-1/2"
          />

          <div className="space-y-7 md:space-y-10">
            {educationJourney.map((item, index) => {
              const JourneyIcon = journeyIcons[index] ?? GraduationCap;
              const isGraduated = item.percentage === 'Graduated';

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-4 md:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] md:gap-5"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.45, delay: 0.25 + index * 0.18 }}
                    className="z-10 col-start-1 mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-200/30 bg-slate-900 text-cyan-200 shadow-lg shadow-cyan-950/50 md:col-start-2 md:row-start-1 md:mx-auto"
                  >
                    <JourneyIcon aria-hidden="true" className="h-5 w-5" />
                  </motion.div>

                  <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{ duration: 0.55, delay: 0.2 + index * 0.18 }}
                    whileHover={{ y: -4 }}
                    className={`col-start-2 rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl shadow-black/10 transition-colors hover:border-cyan-300/25 hover:bg-slate-900 sm:p-7 md:row-start-1 ${
                      index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-3'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
                          {item.phase}
                        </p>
                        <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                          {item.level}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-slate-300">
                          {item.year}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-sm font-semibold ${
                            isGraduated
                              ? 'border border-emerald-300/20 bg-emerald-300/10 text-emerald-200'
                              : 'border border-cyan-300/20 bg-cyan-300/10 text-cyan-200'
                          }`}
                        >
                          {item.percentage}
                        </span>
                      </div>
                    </div>

                    <h4 className="mt-5 font-semibold text-slate-100">{item.board}</h4>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
                      <MapPin aria-hidden="true" className="h-4 w-4 flex-shrink-0 text-cyan-300" />
                      {item.institution} · {item.location}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-slate-300">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.subjects.slice(0, 4).map((subject) => (
                        <span
                          key={subject}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                        >
                          {subject}
                        </span>
                      ))}
                      {item.subjects.length > 4 && (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">
                          +{item.subjects.length - 4}
                        </span>
                      )}
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneyPage;
