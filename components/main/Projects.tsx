import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 px-4"
      id="projects"
    >
      <div className="max-w-7xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gradient-start via-accent-purple to-gradient-end mb-4">
          Featured Projects
        </h2>
        <p className="text-zinc-400 text-lg mb-16 max-w-2xl">
          A showcase of my recent work building scalable web applications with modern technologies
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">  
          <ProjectCard
            src="/branditbg.png"
            title="AI-Powered Marketing Copy Generator"
            description="A cutting-edge AI-powered marketing platform that revolutionizes how businesses create their brand content. Built with Next.js and AWS serverless infrastructure, this application empowers users to generate professional brand and marketing copy instantly through OpenAI's powerful API."
            technologies={["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "OpenAI API", "AWS"]}
            demoLink="https://brandit-beta.vercel.app/"
            githubLink="https://github.com/jnjerin/brandit"
            index={0}
            metric="+40% Engagement"
          />
          <ProjectCard
            src="/domovie.png"
            title="Instant Movie Search & Discovery Platform"
            description="A sophisticated movie discovery platform powered by the TMDB API, delivering real-time movie data through an optimized architecture that separates client and server concerns and a component-based structure that ensures scalability. The dark-mode enabled interface combines Tailwind's utility-first approach with Next.js server components to create a fast, responsive experience where users can explore and search through an extensive movie database with instant results."
            technologies={["Next.js", "React", "JavaScript", "Tailwind CSS", "TMDB API"]}
            demoLink="https://domovie-beta.vercel.app/"
            githubLink="https://github.com/jnjerin/domovie"
            index={1}
            metric="Real-time Search"
          />
          <ProjectCard 
            src="/portfolionew.png"
            title="Modern Next.js Portfolio with Dynamic Interactions"
            description="A modern web portfolio combining sleek design principles with dynamic interactions. Features an elegant responsive grid system with smooth animations and gradient aesthetics. Project cards showcase comprehensive details including technology stack badges, and direct links to both demos and source code, creating an engaging platform to highlight development expertise."
            technologies={["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Resend API"]}
            demoLink="https://portfolio-joan-njeris-projects.vercel.app/"
            githubLink="https://github.com/jnjerin/portfolio"
            index={2}
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;