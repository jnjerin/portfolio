export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  technologies: string[];
  githubLink: string;
  demoLink?: string;
  status: "deployed" | "in-progress" | "completed";
  
  // Case Study Content
  overview: string;
  challenge: string;
  solution: string;
  approach: string;
  
  // Media
  images?: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
  videoLink?: string; // Loom or YouTube embed
  
  // Architecture & Details
  architecture?: string;
  keyFeatures: string[];
  techStackDetails?: Record<string, string>; // Tech name -> description
  
  // Metrics & Results
  metrics?: Array<{
    label: string;
    value: string;
  }>;
  
  // Timeline/Phases
  phases?: Array<{
    name: string;
    duration: string;
    description: string;
  }>;
  
  learnings?: string[];
  futureEnhancements?: string[];
}

export const caseStudies: CaseStudy[] = [
  // Example - Remove or modify as needed
  // {
  //   id: "1",
  //   slug: "your-project-slug",
  //   title: "Project Title",
  //   description: "Full description...",
  //   shortDescription: "Short description",
  //   thumbnail: "/project-thumbnail.png",
  //   technologies: ["Next.js", "React", "TypeScript"],
  //   githubLink: "https://github.com/...",
  //   demoLink: "https://...",
  //   status: "completed",
  //   overview: "Overview text...",
  //   challenge: "Challenge text...",
  //   solution: "Solution text...",
  //   approach: "Approach text...",
  //   keyFeatures: ["Feature 1", "Feature 2"],
  //   metrics: [
  //     { label: "Performance Improvement", value: "+40%" },
  //   ],
  // },
];

export const getCaseStudyBySlug = (slug: string): CaseStudy | undefined => {
  return caseStudies.find((study) => study.slug === slug);
};
