'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { slideInFromLeft } from '@/utils/motion'

const AboutMe = () => {
  return (
    <div className="flex items-center justify-center relative py-20" id="about">
      <div className="max-w-4xl px-4 w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div 
            variants={slideInFromLeft(0.3)}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-100">
              About Me
            </h2>

            <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
              I'm a full-stack engineer who builds systems that scale — from blockchain automation tooling to AI-powered platforms.
            </p>

            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
              I've contributed to open-source projects at the Hyperledger Foundation (blockchain network automation) and Eclipse Adoptium (Java runtime verification), where I worked with globally distributed teams to build developer tooling used by thousands of engineers. I've also built client-facing web applications, serverless AI platforms on AWS, and a clinical trials management system with distributed backend architecture.
            </p>

            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
              My strongest work combines React/Next.js/TypeScript frontends with Node.js backends. I'm comfortable with cloud infrastructure (AWS, Docker, Kubernetes) and deployment pipelines.
            </p>

            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
              I work across the full stack — from UI components to CI/CD pipelines — and I enjoy projects that involve AI integrations, distributed systems, or domain-specific requirements like healthcare compliance.
            </p>
          </motion.div>

          <motion.div 
            variants={slideInFromLeft(0.5)}
            className="flex justify-center mt-12"
          >
            <a 
              href="#skills" 
              className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-surface/60 ring-1 ring-white/10 hover:bg-surface/80 hover:ring-white/20 transition-all duration-300"
            >
              <span className="text-lg font-semibold text-accent">
                Explore My Skills
              </span>
              <svg 
                className="w-6 h-6 text-accent group-hover:translate-y-1 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default AboutMe
