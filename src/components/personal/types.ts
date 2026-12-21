export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  resume: { en: string; fr: string };
  availability: { short: string; long: string };
  contact: ContactInfo;
  summary: string;
}

export interface ProjectDetails {
  overview: string;
  examplePrompts?: string[];
  highlights: { title: string; description: string }[];
  stack: string[];
}

export interface Project {
  slug?: string;
  details?: ProjectDetails;
  title: string;
  description: string;
  image: string;
  /** 'contain' shows the whole image (e.g. a diagram) instead of cropping it */
  imageFit?: 'cover' | 'contain';
  tech: string[];
  demo: string;
  video?: string;
  writeups?: { label: string; href: string }[];
  github: string;
  githubLabel?: string;
  metrics: string;
  domains: string[];
  featured?: boolean;
}