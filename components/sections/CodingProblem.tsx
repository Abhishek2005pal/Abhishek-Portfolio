'use client';

import { codingPlatforms } from '@/data/constants';
import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, Trophy } from 'lucide-react';
import Image from 'next/image';

const platformStyles: Record<string, {
  accent: string;
  iconFrame: string;
  glow: string;
  hoverBorder: string;
}> = {
  LeetCode: {
    accent: 'text-amber-300',
    iconFrame: 'border-amber-300/20 bg-amber-300/10',
    glow: 'bg-amber-400',
    hoverBorder: 'hover:border-amber-300/30',
  },
  GeeksforGeeks: {
    accent: 'text-emerald-300',
    iconFrame: 'border-emerald-300/20 bg-emerald-300/10',
    glow: 'bg-emerald-400',
    hoverBorder: 'hover:border-emerald-300/30',
  },
  CodeChef: {
    accent: 'text-orange-300',
    iconFrame: 'border-orange-300/20 bg-orange-300/10',
    glow: 'bg-orange-400',
    hoverBorder: 'hover:border-orange-300/30',
  },
};

const CodingProblemsPage = () => {
  return (
    <section
      id="coding-platforms"
      className="ambient-background relative overflow-hidden bg-slate-950 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,rgba(8,145,178,0.12),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Competitive programming
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Coding <span className="text-cyan-300">Profiles</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            A snapshot of my problem-solving practice across coding platforms.
          </p>
        </motion.header>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {codingPlatforms.map((platform, index) => {
            const style = platformStyles[platform.platform] ?? {
              accent: 'text-cyan-300',
              iconFrame: 'border-cyan-300/20 bg-cyan-300/10',
              glow: 'bg-cyan-400',
              hoverBorder: 'hover:border-cyan-300/30',
            };

            return (
              <motion.a
                key={platform.platform}
                href={platform.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${platform.platform} profile`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -5 }}
                className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/75 p-6 shadow-xl shadow-black/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 sm:p-7 ${style.hoverBorder}`}
              >
                <div className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-[0.08] blur-3xl transition-opacity group-hover:opacity-20 ${style.glow}`} />

                <div className="relative flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl border ${style.iconFrame}`}>
                      <Image
                        src={platform.imagePath}
                        alt=""
                        width={40}
                        height={40}
                        className="h-10 w-10 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-xl font-semibold text-white">
                        {platform.platform}
                      </h3>
                      {platform.stats.rank && (
                        <p className={`mt-1 text-sm font-medium ${style.accent}`}>
                          {platform.stats.rank}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 flex-shrink-0 text-slate-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </div>

                <div className="relative mt-9 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-400">Problems solved</p>
                    <p className={`mt-1 text-5xl font-bold tracking-tight ${style.accent}`}>
                      {platform.stats.problemsSolved}
                      {platform.platform === 'LeetCode' && '+'}
                    </p>
                  </div>
                  {platform.stats.streak !== undefined && (
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300">
                      <Flame aria-hidden="true" className="h-4 w-4 text-orange-300" />
                      <span>{platform.stats.streak}-day streak</span>
                    </div>
                  )}
                </div>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {platform.stats.rating !== undefined && (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                      Rating {platform.stats.rating}
                    </span>
                  )}
                  {platform.stats.contests !== undefined && (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300">
                      {platform.stats.contests} contests
                    </span>
                  )}
                </div>

                <div className="relative mt-auto flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-medium text-slate-400 transition-colors group-hover:text-white">
                  <Trophy aria-hidden="true" className="h-4 w-4 text-slate-500" />
                  View profile
                  <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CodingProblemsPage;
