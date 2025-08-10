'use client'
import { ArrowLeft, ChevronRight, ExternalLink, Gamepad2, Github, Play, Thermometer, Users } from 'lucide-react';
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
      return <Users className="w-8 h-8" />;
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

  const MainDemoCard = () => (
    <div className="max-w-md mx-auto">
      <div 
        className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500 via-blue-500 to-cyan-500 p-1 shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-3xl cursor-pointer"
        onClick={() => setIsExpanded(true)}
      >
        <div className="relative h-80 rounded-xl bg-gray-900 p-8 transition-all duration-300 group-hover:bg-gray-800">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
            <div className="h-full w-full bg-gradient-to-br from-sky-600 to-blue-600 rounded-xl"></div>
          </div>
          
          {/* Header */}
          <div className="relative z-10 text-center mb-6">
            <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-sky-600 to-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
              <Play className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">My Project Portfolio</h2>
            <p className="text-gray-300 text-sm">Explore my innovative web applications</p>
          </div>

          {/* Stats */}
          <div className="relative z-10 grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-sky-400">{interactiveDemos.length}</div>
              <div className="text-xs text-gray-400">Live Apps</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">Modern</div>
              <div className="text-xs text-gray-400">Design</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">React</div>
              <div className="text-xs text-gray-400">Built with</div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-600 to-blue-600 text-white rounded-xl font-semibold text-sm shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <span>View My Work</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Floating elements */}
          <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-8 left-6 w-2 h-2 bg-sky-400 rounded-full animate-ping"></div>
        </div>
      </div>
    </div>
  );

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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black py-16 px-4">
      <div className="container mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r  dark:text-white mb-4">
            My  Small Project Showcase
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {isExpanded 
              ? "Explore each project and see the live demos in action" 
              : "A selection of small but creative web applications I've built to learn and experiment with web technologies."
            }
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