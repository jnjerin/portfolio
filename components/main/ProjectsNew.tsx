"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import { projects, filterProjectsByTag, ProjectTag } from "@/data/projects";
import ProjectFilter from "@/components/projects/ProjectFilter";
import ProjectGridCard from "@/components/projects/ProjectGridCard";

const ProjectsNew = () => {
  const [activeTag, setActiveTag] = useState<ProjectTag | null>(null);
  const filteredProjects = filterProjectsByTag(activeTag);

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      <div className="max-w-7xl w-full">
        {/* Header */}
        <motion.div
          variants={slideInFromTop}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gradient-start via-accent-purple to-gradient-end mb-4">
            Featured Projects
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl">
            A showcase of professional projects built with modern technologies.
            Each project includes detailed case studies of decisions,
            challenges, and engineering insights.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          variants={slideInFromTop}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <ProjectFilter activeTag={activeTag} onFilterChange={setActiveTag} />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <ProjectGridCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-zinc-400 text-lg">
              No projects found for this filter. Try selecting a different
              category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsNew;
