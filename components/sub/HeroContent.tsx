"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/utils/motion";

const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-center px-4 md:px-20 mt-20 lg:mt-40 w-full z-[20] relative"
    >
      <div className="absolute inset-0 aurora opacity-40 pointer-events-none" />

      <div className="h-full w-full flex flex-col gap-6 justify-center m-auto text-start relative z-10">
        <motion.div variants={slideInFromLeft(0.3)} className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-100 max-w-[800px]">
            Joan Njeri Ndegwa
          </h1>

          <div className="flex flex-wrap gap-2">
            <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-gradient-start/10 to-accent/10 ring-1 ring-gradient-start/30 font-medium text-sm text-transparent bg-clip-text bg-gradient-to-r from-gradient-start to-accent">
              Full-Stack Engineer
            </div>
            <div className="text-sm text-zinc-400 px-1">|</div>
            <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-accent-purple/10 to-highlight/10 ring-1 ring-accent-purple/30 font-medium text-sm text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-highlight">
              Open Source Contributor
            </div>
          </div>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.5)}
          className="text-base md:text-lg text-zinc-400 my-4 max-w-[700px] leading-relaxed"
        >
          I build web applications that solve real problems, with a focus on scalable backend systems, cloud infrastructure, and AI integrations. I work with Next.js, React, TypeScript, and Node.js. I'm most excited about roles where I can build robust backend systems while shipping features users interact with. I've contributed to open-source projects at Hyperledger Foundation and Eclipse Adoptium.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(0.8)}
          className="flex flex-wrap gap-4 mt-8"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-semibold transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_0_20px_rgba(96,165,250,0.4)] hover:-translate-y-0.5"
          >
            View Projects
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>

          <a
            href="/resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface/60 ring-1 ring-white/10 text-zinc-100 font-semibold transition-all duration-300 hover:bg-surface/80 hover:ring-white/20"
            download
          >
            Resume
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface/60 ring-1 ring-white/10 text-zinc-100 font-semibold transition-all duration-300 hover:bg-surface/80 hover:ring-white/20"
          >
            Let's Connect
          </a>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center mt-10 lg:mt-0"
      >
        <Image
          src="/mainIconsdark.svg"
          alt="work icons"
          height={650}
          width={650}
          className="w-[300px] md:w-[650px] h-auto object-contain hover:scale-105 transition-transform duration-500"
          priority
        />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;
