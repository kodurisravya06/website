export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  role: string;
  githubUrl?: string;
  liveUrl?: string;
  previewUrl?: string; // Cinematic placeholder background
  highlights: string[];
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  type: "academic" | "hackathon" | "career" | "achievement";
  description: string;
  details: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  badge: string; // Icon identifier
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: number; // 0-100 percentage
    category: string;
  }[];
}
