export interface Project {
  id: string;
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  tags: string[];
  featured: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description: string;
}

export interface Hero {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  imageUrl: string;
  roles: string[];
  techStack: string[];
}
