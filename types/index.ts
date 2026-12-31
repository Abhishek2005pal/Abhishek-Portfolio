export interface Project {
  id: string;
  title: string;
  image?: string; // Add this optional property
  description: string;
  longDescription?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  featured: boolean;
  category: 'web' | 'mobile' | 'desktop' | 'other';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string[];
  technologies: string[];
  type: 'internship' | 'fulltime' | 'freelance' | 'project';
}

export interface Skill {
  name: string;
  level: number; // 1-100
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'other' | 'programming';
  icon?: string;
}

export interface TechTimelineItem {
  id: string;
  tech: string;
  year: string;
  phase: string;
  description: string;
  icon?: string;
  color: string;
}

export interface JourneyItem {
  id: string;
  title: string;
  date: string;
  description: string;
  icon: string;
  milestone: boolean;
}

export interface CodingStats {
  platform: string;
  stats: {
    problemsSolved: number;
    streak: number;
    rank?: string;
    contests?: number;
    rating?: number;
  };
  profileUrl: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  color: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

// types/index.ts - Add these to your existing types file

export type DemoCategory = 'utility' | 'game' | 'application';

export interface InteractiveDemo {
  id: string;
  title: string;
  description: string;
  component: string;
  category: DemoCategory;
  liveUrl: string;
  githubUrl: string;
}

export interface EducationItem {
  id: number;           // Unique identifier for each education level
  level: string;        // "Class 10th", "Class 12th", "Bachelor's Degree"
  board: string;        // "CBSE Board", "PCM Stream", "IIIT Kalyani"
  percentage: string;   // Academic result or completion status
  year: string;         // "2020", "2022", "2022-2026"
  phase: string;        // "Foundation Years", "Specialization Phase", etc.
  description: string;  // Detailed description of achievements
  color: string;        // Hex color code for theming (#10B981, #3B82F6, #8B5CF6)
  subjects: string[];   // Array of key subjects studied
  institution: string;  // Full institution name
  location: string;     // Location of the institution
}

// Journey Interface - For personal milestones and achievements
export interface Journey {
  id: string;
  title: string;
  date: string;
  description: string;
  icon: string;
  milestone: boolean;
}

// Coding Platforms Interface - Enhanced version based on your component
export interface CodingPlatforms {
  platform: string;
  stats: {
    problemsSolved: number;
    streak: number;
    rank?: string;
    contests?: number;
    rating?: number;
  };
  profileUrl: string;
  icon: string;
   imagePath: string; // Change from logo: string to imagePath: string
  // Additional properties based on your component usage
  logo?: string;        // For emoji/icon display
  color?: string;       // For gradient colors like "from-yellow-400 to-orange-500"
  bgColor?: string;     // For background colors like "bg-yellow-50"
  borderColor?: string; // For border colors like "border-yellow-200"
}