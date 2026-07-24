export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'AI/ML' | 'Databases' | 'Cloud/DevOps' | 'Tools & Platforms' | 'Data Analysis';
  icon: string; // Lucide icon name or image path
  level?: number; // 0 to 100
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: 'AI/ML & CV' | 'Data Analysis' | 'Web Development';
  highlights: string[];
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Project / Academic' | 'Training';
  responsibilities: string[];
  achievements: string[];
  techStack: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  skills: string[];
  icon?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  score: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    tagline: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    aboutSummary: string;
    careerObjective: string;
    yearsExperience: string;
    projectsCompleted: string;
    accuracyAchievement: string;
    avatarUrl: string;
    resumeUrl: string;
    softSkills: string[];
  };
  skills: Skill[];
  projects: Project[];
  experiences: ExperienceItem[];
  certifications: Certification[];
  education: EducationItem[];
  testimonials: Testimonial[];
}
