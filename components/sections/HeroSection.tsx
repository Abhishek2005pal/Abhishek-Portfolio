'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaDownload, FaEnvelope, FaEye } from 'react-icons/fa';
import { personalInfo } from '../../data/constants';

export const HeroSection = () => {
  const handleDownloadResume = () => {
    window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer');
  };

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="ambient-background relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_72%,rgba(2,6,23,0.9))]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-center lg:text-left"
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-sm font-medium text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-cyan-300" />
            Computer Science Graduate · IIIT Kalyani
          </p>

          <p className="text-2xl font-medium tracking-tight text-white sm:text-3xl">Hi, I&apos;m</p>
          <h1 className="mt-1 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          <p className="mt-6 text-2xl font-medium text-slate-200 sm:text-3xl">
            {personalInfo.tagline}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-400 sm:text-lg lg:mx-0">
            {personalInfo.bio}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <button
              onClick={() => scrollTo('#projects')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              <FaEye aria-hidden="true" />
              View projects
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 font-semibold text-slate-100 transition hover:border-cyan-300/50 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              <FaEnvelope aria-hidden="true" />
              Get in touch
            </button>
            <button
              onClick={handleDownloadResume}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-medium text-slate-400 transition hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              <FaDownload aria-hidden="true" />
              Resume
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[25rem]"
        >
          <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/[0.03]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900 shadow-2xl shadow-cyan-950/40 ring-1 ring-black/30">
            <Image
              src="/ap-photo-2.jpg"
              alt={`${personalInfo.name}, full-stack developer`}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 400px"
              className="object-cover object-[center_32%] transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/5" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-sm font-medium text-cyan-200">Software development</p>
              <p className="mt-1 text-xl font-semibold text-white">Thoughtful ideas, built for the web.</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-slate-900/95 px-5 py-4 shadow-xl sm:block">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Core technologies</p>
            <p className="mt-1 font-medium text-slate-100">React · Next.js · Node.js</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
