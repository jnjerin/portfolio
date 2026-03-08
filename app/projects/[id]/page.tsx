'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProjectById, getStatusColor } from '@/data/projects';
import { useParams } from 'next/navigation';

const ProjectDetailPage = () => {
  const params = useParams();
  const id = params.id as string;
  const project = getProjectById(id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-zinc-100 mb-4">Project Not Found</h1>
          <p className="text-zinc-400 mb-8">
            Sorry, we couldn't find the project you're looking for.
          </p>
          <Link
            href="/#projects"
            className="inline-block px-6 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-all"
          >
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const statusColor = getStatusColor(project.status);

  return (
    <article className="min-h-screen bg-[#030014] py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-accent transition-colors mb-8"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Projects
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-2">
                {project.title}
              </h1>
              <p className="text-xl text-zinc-400">{project.tagline}</p>
            </div>
            <div
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${statusColor.bg} ${statusColor.text}`}
            >
              {project.status}
            </div>
          </div>

          {/* Thumbnail */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden ring-1 ring-white/10 my-8">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-all"
              >
                Visit Live Site
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-surface/60 text-zinc-300 rounded-lg font-medium ring-1 ring-white/10 hover:bg-surface/80 transition-all"
              >
                View Code on GitHub
              </a>
            )}
            {project.demoVideoUrl && (
              <a
                href={project.demoVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-surface/60 text-zinc-300 rounded-lg font-medium ring-1 ring-white/10 hover:bg-surface/80 transition-all"
              >
                Watch Demo
              </a>
            )}
          </div>
        </header>

        {/* Tech Stack */}
        <section className="mb-16 p-6 rounded-xl bg-surface/30 ring-1 ring-white/10">
          <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-accent/10 text-accent rounded-lg text-sm font-medium ring-1 ring-accent/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Overview */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-zinc-100 mb-4">Overview</h2>
          <p className="text-zinc-400 leading-relaxed text-lg">{project.description}</p>
        </section>

        {/* Problem Statement */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-zinc-100 mb-4">Problem Statement</h2>
          <div className="p-6 rounded-xl bg-surface/30 ring-1 ring-white/10">
            <p className="text-zinc-400 leading-relaxed text-lg">{project.problem}</p>
          </div>
        </section>

        {/* Architecture */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-zinc-100 mb-4">Architecture</h2>
          <div className="p-6 rounded-xl bg-surface/30 ring-1 ring-white/10">
            <p className="text-zinc-400 leading-relaxed text-lg">{project.architecture}</p>
          </div>
        </section>

        {/* Engineering Decisions */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-zinc-100 mb-4">Key Engineering Decisions</h2>
          <ul className="space-y-3">
            {project.decisions.map((decision, idx) => (
              <li key={idx} className="flex gap-4 p-4 rounded-lg bg-surface/30 ring-1 ring-white/10">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                  <svg
                    className="w-4 h-4 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-zinc-400 leading-relaxed">{decision}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Challenges */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-zinc-100 mb-4">Technical Challenges</h2>
          <ul className="space-y-3">
            {project.challenges.map((challenge, idx) => (
              <li key={idx} className="flex gap-4 p-4 rounded-lg bg-surface/30 ring-1 ring-white/10">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-highlight/20 flex items-center justify-center mt-1">
                  <svg
                    className="w-4 h-4 text-highlight"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-zinc-400 leading-relaxed">{challenge}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Improvements */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-zinc-100 mb-4">What I Would Improve</h2>
          <ul className="space-y-3">
            {project.improvements.map((improvement, idx) => (
              <li key={idx} className="flex gap-4 p-4 rounded-lg bg-surface/30 ring-1 ring-white/10">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-start/20 flex items-center justify-center mt-1">
                  <svg
                    className="w-4 h-4 text-gradient-start"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <p className="text-zinc-400 leading-relaxed">{improvement}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="pt-12 border-t border-white/10 text-center">
          <p className="text-zinc-400 mb-6">Interested in more projects?</p>
          <Link
            href="/#projects"
            className="inline-block px-8 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-all"
          >
            View All Projects
          </Link>
        </section>
      </div>
    </article>
  );
};

export default ProjectDetailPage;
