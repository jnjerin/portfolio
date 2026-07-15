'use client'

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/utils/motion";
import { useState } from "react";

interface Props {
  src: string;
  title: string;
  description: string;
  technologies: string[];
  demoLink?: string;
  caseStudyLink?: string;
  githubLink: string;
  index: number;
  metric?: string;
}

const ProjectCard = ({ src, title, description, technologies, demoLink, caseStudyLink, githubLink, index, metric }: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <motion.div 
      variants={index % 2 === 0 ? slideInFromLeft(index * 0.1) : slideInFromRight(index * 0.1)}
      initial="hidden"
      animate="visible"
      className="group relative overflow-hidden rounded-2xl bg-surface/40 ring-1 ring-white/10 transition-all duration-300 ease-out
      hover:bg-surface/60 
      hover:ring-white/20
      hover:-translate-y-1
      hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]
      cursor-pointer flex flex-col"
    >
      <div className="relative overflow-hidden">
        <Image
          src={src}
          alt={title}
          width={1000}
          height={1000}
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {metric && (
          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-highlight/90 backdrop-blur-sm">
            <span className="text-xs font-semibold text-zinc-900">{metric}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl md:text-2xl font-semibold text-zinc-100 mb-3 group-hover:text-accent transition-colors">
          {title}
        </h3>

        <p className="text-zinc-400 mb-4 flex-grow leading-relaxed text-sm md:text-base">
          {isExpanded ? description : description.slice(0, 150)}
          {description.length > 150 && (
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="ml-2 text-accent hover:text-accent/80 font-medium transition-colors"
            >
              {isExpanded ? "Show Less" : "...Read More"}
            </button>
          )}
        </p>
        
        <div className="mt-auto space-y-4">
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1 rounded-full ring-1 ring-white/10 text-zinc-300 text-xs md:text-sm transition-all duration-300 hover:ring-accent/50 hover:text-accent"
              >
                {tech}
              </span>          
            ))}
          </div>

          <div className="flex gap-3">
            {(demoLink || caseStudyLink) && (
              <a 
                href={demoLink || caseStudyLink || "#"} 
                target={demoLink ? "_blank" : undefined}
                rel={demoLink ? "noopener noreferrer" : undefined}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-accent text-white rounded-lg font-medium transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_0_20px_rgba(96,165,250,0.3)]"
              >
                <span>Demo</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
            <a 
              href={githubLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-surface/60 ring-1 ring-white/10 text-zinc-100 rounded-lg font-medium transition-all duration-300 hover:bg-surface/80 hover:ring-white/20"
            >
              <span>GitHub</span>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
