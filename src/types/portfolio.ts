export interface Experience {
  title: string;
  organization: string;
  duration: string;
  description: string;
}

export interface Achievement {
  title: string;
  description?: string;
}

export interface Project {
  name: string;
  description: string;
  link: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  details?: string;
}

export interface Skill {
  name: string;
  category: 'technical' | 'soft' | 'tools';
}

export interface Contact {
  email: string;
  linkedin: string;
  github: string;
}
