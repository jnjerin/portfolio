"use client";

import React from "react";
import SkillDataProvider from "../sub/SkillDataProvider";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import {
  Core_Stack,
  Proficient_With,
  AI_Integration_skill,
  Familiar_With,
} from "@/constants";

const Skills = () => {
  const skillTiers = [
    {
      title: "Core Stack",
      subtitle: "What I build with every day",
      icon: (
        <svg
          className="w-6 h-6"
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
      ),
      skills: Core_Stack,
      color: "from-gradient-start to-accent",
      bgColor: "from-gradient-start/20 to-accent/20",
      ringColor: "ring-gradient-start/30",
      textColor: "text-gradient-start",
    },
    {
      title: "Proficient With",
      subtitle: "Used in multiple projects",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      skills: Proficient_With,
      color: "from-accent-purple to-highlight",
      bgColor: "from-accent-purple/20 to-highlight/20",
      ringColor: "ring-accent-purple/30",
      textColor: "text-accent-purple",
    },
    {
      title: "AI & Integration Experience",
      subtitle: "Dedicated AI and API integration work",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      ),
      skills: AI_Integration_skill,
      color: "from-highlight to-accent-purple",
      bgColor: "from-highlight/20 to-accent-purple/20",
      ringColor: "ring-highlight/30",
      textColor: "text-highlight",
    },
    {
      title: "Familiar With",
      subtitle: "Learning or occasional use",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
      ),
      skills: Familiar_With,
      color: "from-accent to-gradient-end",
      bgColor: "from-accent/20 to-gradient-end/20",
      ringColor: "ring-accent/30",
      textColor: "text-accent",
    },
  ];

  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20 px-4"
    >
      <div className="max-w-7xl w-full">
        <motion.div
          variants={slideInFromTop}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-full h-auto flex flex-col items-center justify-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gradient-start via-accent-purple to-gradient-end mb-4">
            Technical Skills
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl text-center">
            Organized by proficiency level and frequency of use
          </p>
        </motion.div>

        <div className="space-y-16">
          {skillTiers.map((tier, tierIndex) => (
            <motion.div
              key={tier.title}
              variants={
                tierIndex % 2 === 0
                  ? slideInFromLeft(0.3)
                  : slideInFromRight(0.3)
              }
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${tier.bgColor} ring-1 ${tier.ringColor}`}
                >
                  <span className={`${tier.textColor}`}>{tier.icon}</span>
                </div>
                <div>
                  <h3
                    className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${tier.color}`}
                  >
                    {tier.title}
                  </h3>
                  <p className="text-sm text-muted">{tier.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                {tier.skills.map((skill, index) => (
                  <SkillDataProvider
                    key={`${tier.title}-${index}`}
                    src={skill.Image}
                    width={skill.width}
                    height={skill.height}
                    index={index}
                    name={skill.skill_name}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Focus Areas */}
        <motion.div
          variants={slideInFromTop}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl bg-surface/40 ring-1 ring-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h4 className="text-xl font-semibold text-zinc-100 mb-2">
                Current Focus Areas
              </h4>
              <p className="text-muted">
                Deepening expertise in backend architecture, AI integrations, and cloud-native development
              </p>
            </div>
            <div className="flex gap-2 flex-wrap justify-center md:justify-end">
              <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-gradient-start/10 to-accent/10 ring-1 ring-gradient-start/30 font-medium text-sm">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gradient-start to-accent">
                  Backend Systems
                </span>
              </div>
              <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent-purple/10 to-highlight/10 ring-1 ring-accent-purple/30 font-medium text-sm">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-highlight">
                  AI/ML
                </span>
              </div>
              <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-highlight/10 to-accent-purple/10 ring-1 ring-highlight/30 font-medium text-sm">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-highlight to-accent-purple">
                  Cloud Infrastructure
                </span>
              </div>
              <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent/10 to-gradient-end/10 ring-1 ring-accent/30 font-medium text-sm">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-gradient-end">
                  Open Source
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
