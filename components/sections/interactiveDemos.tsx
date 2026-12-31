'use client'
import { ArrowLeft, ChevronRight, ExternalLink, Gamepad2, Github, Play, Search, ShoppingCart, Thermometer, Users } from 'lucide-react';
import { useState } from 'react';

// Import your data and types
// import { interactiveDemos } from '../data';
// import { DemoCategory } from '../types';
import { interactiveDemos } from '@/data/constants';
import { DemoCategory } from '@/types';

// Icon mapping
const getIcon = (component: string) => {
  switch (component) {
    case 'TemperatureConverter':
      return <Thermometer className="w-8 h-8" />;
    case 'PuzzleGame':
      return <Gamepad2 className="w-8 h-8" />;
    case 'SocialMediaApp':
    case 'CrystalPeople':
      return <Users className="w-8 h-8" />;
    case 'ProductSearchEngine':
      return <Search className="w-8 h-8" />;
    case 'CantillApp':
      return <ShoppingCart className="w-8 h-8" />;
    default:
      return <Play className="w-8 h-8" />;
  }
};

// Category colors - Sky blue themed
const getCategoryColor = (category: DemoCategory) => {
  switch (category) {
    case 'utility':
      return 'from-sky-500 to-blue-600';
    case 'game':
      return 'from-cyan-500 to-teal-600';
    case 'application':
      return 'from-blue-500 to-indigo-600';
    default:
      return 'from-slate-500 to-gray-700';
  }
};

const InteractiveDemos = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const MainDemoCard = () => {
    const categoryCount = new Set(interactiveDemos.map((demo) => demo.category)).size;
    const previewDemos = interactiveDemos.slice(0, 3);

    return (
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-2xl shadow-sky-950/40">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <div className="relative grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-14 lg:py-16">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.8)]" />
              Interactive project lab
            </div>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Little ideas.
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Ready to explore.
              </span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
              A hands-on collection of useful tools, playful experiments, and apps built to solve real problems.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsExpanded(true)}
                className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-950/40 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-900/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Explore the projects
                <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <span className="text-sm text-slate-400">
                {interactiveDemos.length} live projects
              </span>
            </div>

            <div className="mt-10 flex max-w-md divide-x divide-white/10 border-t border-white/10 pt-6">
              <div className="flex-1 pr-5">
                <p className="text-2xl font-bold text-white">{interactiveDemos.length.toString().padStart(2, '0')}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">Projects</p>
              </div>
              <div className="flex-1 px-5">
                <p className="text-2xl font-bold text-white">{categoryCount.toString().padStart(2, '0')}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">Categories</p>
              </div>
              <div className="flex-1 pl-5">
                <p className="text-2xl font-bold text-cyan-300">Live</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">Demos</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center border-t border-white/10 bg-gradient-to-br from-sky-400/[0.06] via-transparent to-indigo-400/[0.08] px-6 py-10 sm:px-10 lg:min-h-[500px] lg:border-l lg:border-t-0">
            <div className="pointer-events-none absolute right-10 top-10 h-40 w-40 rounded-full border border-cyan-300/10" />
            <div className="pointer-events-none absolute right-20 top-20 h-20 w-20 rounded-full border border-indigo-300/10" />

            <div className="relative mx-auto w-full max-w-md">
              <div className="mb-3 flex items-center justify-between px-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                <span>Project index</span>
                <span>01 / {interactiveDemos.length.toString().padStart(2, '0')}</span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-1.5 border-b border-white/10 px-2 pb-3">
                  <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-300/80" />
                  <span className="ml-3 text-xs text-slate-500">abhishek / builds</span>
                </div>

                <div className="space-y-2 py-3">
                  {previewDemos.map((demo, index) => (
                    <div
                      key={demo.id}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.035] p-3 transition-colors hover:border-sky-300/20 hover:bg-white/[0.06]"
                    >
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${getCategoryColor(demo.category)} text-white`}>
                        {getIcon(demo.component)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-100">{demo.title}</span>
                        <span className="mt-1 block text-xs capitalize text-slate-400">{demo.category}</span>
                      </span>
                      <span className="text-xs font-medium tabular-nums text-slate-500">0{index + 1}</span>
                    </div>
                  ))}
                </div>

                {interactiveDemos.length > previewDemos.length && (
                  <div className="flex items-center justify-between border-t border-white/10 px-2 pt-3 text-xs">
                    <span className="text-slate-400">More ideas in the collection</span>
                    <span className="font-semibold text-cyan-300">+{interactiveDemos.length - previewDemos.length}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Live demos and source code
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const DemoCards = () => (
    <div className="max-w-6xl mx-auto">
      {/* Back button */}
      <div className="mb-8">
        <button
          onClick={() => setIsExpanded(false)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sky-400 hover:text-sky-300 font-medium transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Overview
        </button>
      </div>

      {/* Demo cards grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {interactiveDemos.map((demo, index) => (
          <div
            key={demo.id}
            className="group relative overflow-hidden rounded-2xl bg-gray-800 border border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Gradient border */}
            <div className={`absolute inset-0 bg-gradient-to-r ${getCategoryColor(demo.category)} p-[1px] rounded-2xl`}>
              <div className="h-full w-full bg-gray-800 rounded-2xl"></div>
            </div>
            
            {/* Content */}
            <div className="relative p-8 h-full flex flex-col">
              {/* Category badge */}
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${getCategoryColor(demo.category)} text-white capitalize`}>
                  {demo.category}
                </span>
              </div>

              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${getCategoryColor(demo.category)} text-white mb-6 self-start group-hover:scale-110 transition-transform duration-300`}>
                {getIcon(demo.component)}
              </div>

              {/* Title and description */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                {demo.title}
              </h3>
              <p className="text-gray-300 text-sm mb-6 flex-grow leading-relaxed">
                {demo.description}
              </p>

              {/* Action buttons */}
              <div className="flex gap-3">
                <a 
                  href={demo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 py-3 px-4 bg-gradient-to-r ${getCategoryColor(demo.category)} text-white rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2`}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
                <a
                  href={demo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 py-3 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-sky-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="ambient-background min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black px-4 py-16">
      <div className="container mx-auto">
        {/* Title */}
        <div className="mb-14 text-center">
          {!isExpanded && (
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              Made to explore
            </p>
          )}
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {isExpanded ? 'Project Library' : 'Small Projects, Big Ideas'}
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-7 text-slate-300">
            {isExpanded
              ? 'Choose a project to open its live demo or explore the source code.'
              : 'A collection of useful tools, playful experiments, and thoughtful web applications.'}
          </p>
        </div>

        {/* Content */}
        <div className="transition-all duration-700 ease-in-out">
          {!isExpanded ? <MainDemoCard /> : <DemoCards />}
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemos;