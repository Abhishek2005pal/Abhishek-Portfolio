import { CodingPlatforms, EducationItem, Experience, Journey, Project, Skill, SocialLink, TechTimelineItem } from '../types';

export const personalInfo = {
  name: "Abhishek Pal",
  tagline: "Full Stack Developer & Problem Solver",
  email: "abhishek2005pal28@gmail.com",
  phone: "9336789252",
  location: "Ghazipur UP, India",
  resumeUrl: "/Abhishek_Resume_updated.pdf",
  profileImage: "/Abhishek_pal.jpg",
  bio: "Computer Science undergraduate at IIIT Kalyani with a strong foundation in full-stack web development, competitive programming, and open-source contributions. Passionate about building scalable applications and solving real-world problems through technology.",
  education: "Bachelor of Technology in Computer Science, IIIT Kalyani (2022 -26)",
  interests: ["Full Stack Web Development", "Problem Solving","Competitive Programming","Machine Learning"]
};

export const socialLinks: SocialLink[] = [
 {
  name: "Instagram",
  url: "https://instagram.com/_abhi20_pal", // Replace 'yourusername' with your actual Instagram username
  icon: "Instagram", // This will be handled by the getSocialIcon function
  color: "#E4405F" // Instagram's brand color
},
 {
    name: "Twitter",
    url: "https://twitter.com/iamabhishek_pal",
    icon: "FaTwitter",
    color: "#1DA1F2"
  },
  {
    name: "GitHub",
    url: "https://github.com/Abhishek2005pal",
    icon: "FaGithub",
    color: "#333"
  },
 {
  "name": "LinkedIn",
  "url": "https://www.linkedin.com/in/abhishek-pal-79215b266/",
  "icon": "FaLinkedin",
  "color": "#0077B5"
}

  // {
  //   name: "Email",
  //   url: "abhishek2005pal28@gmail.com",
  //   icon: "FaEnvelope",
  //   color: "#EA4335"
  // }
];

export const projects: Project[] = [
  {
    id: "1",
    title: "Medicare",
    image: "/medicare.jpg",
    description: "Smart Hospital & Pharmacy Management System.",
    technologies: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MySQL", "JWT", "Zod"],
    liveUrl: "https://medicare-abhishek-henna.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/MediCare-Abhishek",
    featured: true,
    category: "web"
  },
  {
    id: "2",
    title: "A11yChecker",
    description: "Web accessibility scanning tool using Pa11y",
    image: "/project1.png",
    longDescription: "A full-stack accessibility auditing platform built with Next.js and Node.js. It allows users to scan websites for accessibility issues using Pa11y, displays issue summaries and scores, and supports both authenticated and guest access with a clean, responsive UI.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Pa11y", "Tailwind CSS"],
    liveUrl: "https://a11ycheck.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/A11ycheck_frontend",
    imageUrl: "https://a11ycheck.vercel.app/",
    featured: false,
    category: "web"
  },
  {
    id: "3",
    title: "NovaCRM - AI Based CRM Platform",
    image: "/crm.jpg",
    description: "An AI-driven CRM platform to automate campaigns and boost customer engagement.",
    longDescription: "NovaCRM is an AI-powered Customer Relationship Management (CRM) platform built using Next.js and Node.js. It enables businesses to automate marketing campaigns, segment customers intelligently, and track engagement with insightful analytics. The platform combines modern UI/UX design with AI-powered recommendations to help teams drive growth efficiently.",
    technologies: ["Next.js", "Node.js", "Tailwind CSS", "MongoDB", "Express"],
    liveUrl: "https://nova-crm-flame.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/mini-frontend",
    imageUrl: "https://nova-crm-flame.vercel.app/",
    featured: true,
    category: "web"
  },
  {
    id: "4",
    title: "Gymkhana IIIT Kalyani",
    image: "/gymkhana.webp",
    description: "A web platform for the Gymkhana at IIIT Kalyani.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "NextAuth", "Zod"],
    liveUrl: "https://gymkhana-iiit-kalyani.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/Gymkhana_IIIT-Kalyani",
    featured: false,
    category: "web"
  }
];

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Frontend Developer Intern",
    company: "Mensa Brands Pvt. Ltd.",
    duration: "June 2024",
    location: "Gurugram, India",
    description: [
      "Contributed to UI development for high-traffic e-commerce platforms",
      "Built reusable React components with consistent design patterns",
      "Integrated REST APIs to fetch and display dynamic product data",
      "Worked closely with senior developers to improve site performance"
    ],
    technologies: ["React", "Bootstrap","Tailwind CSS","TypeScript"],
    type: "internship"
  },
  {
    id: "2",
    role: "Web Developer Intern",
    company: "RPSG Group: Editorji",
    duration: "Jun 2025 - Jul 2025",
    location: "Sultanpur, Delhi, India",
    description: [
      "Worked on the frontend of a live web application",
      "Fixed UI issues and improved design consistency and responsiveness",
      "Collaborated with the team to implement new features and pages",
      "Learned API integration and deployment workflows in a team setting"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Node.js", "Postman"],
    type: "internship"
  }
];

// Updated Skills with Lucide icon mapping - keeping your exact data structure
export const skills: Skill[] = [
  // Programming Languages & Core CS
  { name: "C", level: 85, category: "programming", icon: "FileCode" },
  { name: "C++", level: 85, category: "programming", icon: "Terminal" },
  { name: "Python", level: 82, category: "programming", icon: "Terminal" },
  { name: "DSA", level: 85, category: "programming", icon: "Cpu" },

  // Frontend
  { name: "HTML/CSS", level: 95, category: "frontend", icon: "Layout" },
  { name: "JavaScript", level: 85, category: "frontend", icon: "FileCode" },
  { name: "TypeScript", level: 80, category: "frontend", icon: "Code2" },
  { name: "React", level: 88, category: "frontend", icon: "Component" },
  { name: "Next.js", level: 85, category: "frontend", icon: "Globe" },
  { name: "Bootstrap", level: 80, category: "frontend", icon: "Palette" },
  { name: "Tailwind CSS", level: 90, category: "frontend", icon: "Palette" },
  
  // Backend
  { name: "Node.js", level: 75, category: "backend", icon: "Server" },
  { name: "Express.js", level: 70, category: "backend", icon: "Zap" },
  { name: "REST APIs", level: 65, category: "backend", icon: "Globe" },
  
  // Database
  { name: "MongoDB", level: 80, category: "database", icon: "Database" },
  { name: "PostgreSQL", level: 75, category: "database", icon: "Database" },
  
  // Tools
  { name: "Git", level: 90, category: "tools", icon: "GitBranch" },
   { name: "VS Code", level: 95, category: "tools", icon: "Monitor" },
  { name: "Docker", level: 60, category: "tools", icon: "Package" },
 
];

export const techTimeline: TechTimelineItem[] = [
  {
    id: "1",
    tech: "HTML & CSS",
    year: "2021",
    phase: "Foundation",
    description: "Started with basic web technologies",
    icon: "FaHtml5",
    color: "#E34F26"
  },
  {
    id: "2",
    tech: "JavaScript",
    year: "2021",
    phase: "Programming Logic",
    description: "Learned programming fundamentals and DOM manipulation",
    icon: "FaJs",
    color: "#F7DF1E"
  },
  {
    id: "3",
    tech: "React",
    year: "2022",
    phase: "Framework Mastery",
    description: "Dove into component-based architecture",
    icon: "FaReact",
    color: "#61DAFB"
  },
  {
    id: "4",
    tech: "Node.js",
    year: "2022",
    phase: "Backend Development",
    description: "Expanded to server-side development",
    icon: "FaNodeJs",
    color: "#339933"
  },
  {
    id: "5",
    tech: "MongoDB",
    year: "2023",
    phase: "Database Management",
    description: "Learned NoSQL database design and operations",
    icon: "SiMongodb",
    color: "#47A248"
  },
  {
    id: "6",
    tech: "Next.js & TypeScript",
    year: "2023",
    phase: "Advanced Development",
    description: "Modern full-stack development with type safety",
    icon: "SiNextdotjs",
    color: "#000000"
  }
];

// Education Journey Data
export const educationJourney: EducationItem[] = [
  {
    id: 1,
    level: "Class 10th",
    board: "CBSE Board",
    percentage: "91%",
    year: "2020",
    phase: "Foundation Years",
    description: "Completed secondary education with excellent grades, building a strong foundation in core subjects. Achieved 91% marks demonstrating consistent academic performance and dedication to studies.",
    color: "#10B981",
    subjects: ["Mathematics", "Science", "English", "Social Studies", "Hindi"],
    institution: "Sunflower Public School",
    location: "Nandganj Ghazipur, UP"
  },
  {
    id: 2,
    level: "Class 12th",
    board: "PCM Stream",
    percentage: "90.4%",
    year: "2022",
    phase: "Specialization Phase",
    description: "Focused on Physics, Chemistry, and Mathematics stream with outstanding results. Scored 90.4% marks, showcasing strong analytical and problem-solving skills essential for engineering.",
    color: "#3B82F6",
    subjects: ["Physics", "Chemistry", "Mathematics", "English", "Hindi"],
    institution: "Rainbow Modern School",
    location: "Nandganj Ghazipur, UP"
  },
  {
    id: 3,
    level: "Bachelor's Degree",
    board: "IIIT Kalyani",
    percentage: "Pursuing",
    year: "2022-2026",
    phase: "Professional Development",
    description: "Currently pursuing undergraduate studies at Indian Institute of Information Technology, Kalyani. Focusing on computer science and information technology with hands-on projects and industry exposure.",
    color: "#8B5CF6",
    subjects: ["Data Structures", "Algorithms", "Web Development", "Database Systems", "Software Engineering"],
    institution: "Indian Institute of Information Technology",
    location: "Kalyani, West Bengal"
  }
];

// Personal Journey - Your life milestones and achievements
export const journey: Journey[] = [
  {
    id: "1",
    title: "Foundation Years - Class 10th",
    date: "2020",
    description: "Completed secondary education with excellent 91% marks in CBSE Board",
    icon: "📚",
    milestone: true
  },
  {
    id: "2",
    title: "Specialization Phase - Class 12th",
    date: "2022", 
    description: "Achieved 90.4% in PCM stream, building strong analytical and problem-solving skills",
    icon: "🔬",
    milestone: true
  },
  {
    id: "3",
    title: "Started Computer Science Journey",
    date: "2022",
    description: "Began undergraduate studies at IIIT Kalyani, focusing on computer science and technology",
    icon: "🎓",
    milestone: true
  },
  {
    id: "4",
    title: "First Internship",
    date: "2024",
    description: "Landed Frontend Developer Internship at Mensa Brands, working on e-commerce platforms",
    icon: "🚀",
    milestone: true
  },
  {
    id: "5",
    title: "Web Development Mastery",
    date: "2024",
    description: "Became proficient in React, Next.js, and modern web development technologies",
    icon: "💻",
    milestone: false
  },
  {
    id: "6",
    title: "Second Internship",
    date: "2025",
    description: "Web Developer Intern at RPSG Group: Editorji, enhancing frontend development skills",
    icon: "🌐",
    milestone: true
  }
];

export const codingPlatforms: CodingPlatforms[] = [
  {
    platform: "LeetCode",
    stats: {
      problemsSolved: 300,
      streak: 45,
      rank: "Knight",
      contests: 15,
      rating: 1650
    },
    profileUrl: "https://leetcode.com/u/Abhishekpal28/",
    icon: "SiLeetcode",
    imagePath: "/leetcode.png", // Replace logo with imagePath
    color: "from-yellow-400 to-orange-500",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200"
  },
  {
    platform: "GeeksforGeeks",
    stats: {
      problemsSolved: 50,
      streak: 30,
      rank: "Expert",
      contests: 8
    },
    profileUrl: "https://www.geeksforgeeks.org/user/a93152fls7/",
    icon: "SiGeeksforgeeks",
    imagePath: "/gfg.png", // Replace logo with imagePath
    color: "from-green-400 to-emerald-500",
    bgColor: "bg-green-50",
    borderColor: "border-green-200"
  },
  {
    platform: "CodeChef",
    stats: {
      problemsSolved: 50,
      streak: 25,
      rank: "3 Star",
      contests: 12,
      rating: 1580
    },
    profileUrl: "https://www.codechef.com/users/abhishekpal93",
    icon: "SiCodechef",
    imagePath: "/codechecf.png", // Replace logo with imagePath
    color: "from-amber-500 to-yellow-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200"
  }
];

// Interactive Demos Data
export const interactiveDemos = [
  {
    id: "temperature-converter",
    title: "Temperature Converter",
    description: "Convert temperatures between Celsius, Fahrenheit, and Kelvin with real-time calculations",
    component: "TemperatureConverter",
    category: "utility" as const,
    liveUrl: "https://temperature-converter-steel-three.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/temperature-converter"
  },
  {
    id: "puzzle-game",
    title: "15 Puzzle Game",
    description: "Classic sliding puzzle game with numbered tiles - arrange them in order to win",
    component: "PuzzleGame",
    category: "game" as const,
    liveUrl: "https://15-puzzlegame.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/15Puzzle"
  },
 {
  id: "dsa-tracker-app",
  title: "DSA Tracker App",
  description: "A responsive web app to track your Data Structures and Algorithms (DSA) progress efficiently.",
  component: "DSATrackerApp",
  category: "application" as const,
  liveUrl: "https://dsa-tracker-five-brown.vercel.app/",
  githubUrl: "https://github.com/Abhishek2005pal/dsaTracker"
},
  {
    id: "weather-app",
    title: "Weather App",
    description: "A location-based weather forecast app using the OpenWeather API.",
    component: "WeatherApp",
    category: "application" as const,
    liveUrl: "https://weather-app-inky-one-53.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/weather-app"
  },
  {
    id: "crystal-people",
    title: "Crystal People",
    description: "A people-operations app for employee check-ins, reflection, and manager workflows.",
    component: "CrystalPeople",
    category: "application" as const,
    liveUrl: "https://crystal-people-lite-five.vercel.app/login",
    githubUrl: "https://github.com/Abhishek2005pal/crystal-people-lite"
  },
  {
    id: "product-search-engine",
    title: "Product Search Engine",
    description: "Upload a product image to discover similar items with AI-powered visual search.",
    component: "ProductSearchEngine",
    category: "application" as const,
    liveUrl: "https://product-search-engine-seven.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/Product-search-engine"
  },
  {
    id: "cantill-app",
    title: "Cantill",
    description: "A procurement platform for managing requests, policies, contracts, and audits.",
    component: "CantillApp",
    category: "application" as const,
    liveUrl: "https://cantill-app.vercel.app/",
    githubUrl: "https://github.com/Abhishek2005pal/Cantill-app"
}

];

// Updated Navigation items with correct href values
export const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Coding Platforms", href: "#coding-platforms" }, // Updated to match section ID
  { name: "Skills", href: "#skills" },
  { name: "Journey", href: "#journey" }, // Updated to match section ID
  { name: "Contact", href: "#contact" }
];