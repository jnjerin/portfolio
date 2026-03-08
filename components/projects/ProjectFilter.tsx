"use client";

import React from "react";
import { ProjectTag, uniqueTags } from "@/data/projects";

interface ProjectFilterProps {
  activeTag: ProjectTag | null;
  onFilterChange: (tag: ProjectTag | null) => void;
}

const ProjectFilter = ({ activeTag, onFilterChange }: ProjectFilterProps) => {
  const filters: (ProjectTag | "All")[] = ["All", ...uniqueTags];

  return (
    <div className="flex flex-wrap gap-3 mb-12">
      {filters.map((filter) => {
        const isActive =
          filter === "All" ? activeTag === null : activeTag === filter;
        const tag = filter === "All" ? null : filter;

        return (
          <button
            key={filter}
            onClick={() => onFilterChange(tag)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              isActive
                ? "bg-accent text-white shadow-lg shadow-accent/30"
                : "bg-surface/40 text-zinc-300 ring-1 ring-white/10 hover:bg-surface/60 hover:ring-white/20"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
};

export default ProjectFilter;
