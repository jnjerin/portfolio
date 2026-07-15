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
              I&apos;m a full-stack engineer who enjoys building software where thoughtful architecture matters just as much as the user experience. My work spans full-stack web applications, backend services, AI-powered systems, cloud technologies, and developer tooling, with a growing focus on designing scalable and maintainable platforms.
            </p>

            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
              Beyond writing code, I&apos;m an active participant in the open source ecosystem, contributing through software engineering, technical writing, documentation, community initiatives, and knowledge sharing. I enjoy collaborating with distributed teams and believe some of the best software is built in the open.
            </p>

            <p className="text-base md:text-lg text-zinc-300 leading-relaxed">
              My strongest experience is building modern web applications with Next.js, React, TypeScript, and Node.js, while designing backend systems that are modular, maintainable, and built to evolve. I&apos;m particularly interested in projects involving backend architecture, cloud services, AI integrations, automation, and solving complex real-world problems.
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
