"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project, getStatusColor } from "@/data/projects";

interface ProjectGridCardProps {
  project: Project;
}

const ProjectGridCard = ({ project }: ProjectGridCardProps) => {
  const statusColor = getStatusColor(project.status);

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group relative overflow-hidden rounded-2xl bg-surface/40 ring-1 ring-white/10 transition-all duration-300 hover:bg-surface/60 hover:ring-white/20 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] cursor-pointer flex flex-col h-full">
        {/* Thumbnail */}
        <div className="relative overflow-hidden bg-surface/80">
          <Image
            src={project.thumbnail}
            alt={project.title}
            width={500}
            height={300}
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Status Badge */}
          <div
            className={`absolute top-4 right-4 px-3 py-1.5 rounded-lg text-xs font-bold backdrop-blur-md ring-1 ring-white/20 ${statusColor.bg} ${statusColor.text}`}
          >
            {project.status}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow">
          {/* Title & Tagline */}
          <div className="mb-4 flex-grow">
            <h3 className="text-lg md:text-xl font-semibold text-zinc-100 mb-2 group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-1 rounded text-xs bg-surface/60 text-zinc-300 ring-1 ring-white/10"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 3 && (
              <span className="px-2 py-1 text-xs text-zinc-400">
                +{project.techStack.length - 3}
              </span>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-accent/10 text-accent ring-1 ring-accent/30 whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4 border-t border-white/10">
            <button
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="px-4 py-2 text-xs font-medium text-center bg-accent text-white rounded-md transition-all hover:bg-accent/90 min-w-[70px]"
            >
              Details
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-4 py-2 text-xs font-medium text-center bg-surface/60 text-zinc-300 rounded-md ring-1 ring-white/10 hover:bg-surface/80 transition-all min-w-[70px]"
              >
                {project.liveButtonLabel || "Live"}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-4 py-2 text-xs font-medium text-center bg-surface/60 text-zinc-300 rounded-md ring-1 ring-white/10 hover:bg-surface/80 transition-all min-w-[70px]"
              >
                {project.githubButtonLabel || "Code"}
              </a>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectGridCard;
