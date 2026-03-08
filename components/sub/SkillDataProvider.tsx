'use client'

import Image from "next/image";
import { motion } from "framer-motion";

interface SkillDataProviderProps {
  src: string;
  width: number;
  height: number;
  index: number;
  name: string;
}

const SkillDataProvider = ({ src, width, height, index, name }: SkillDataProviderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group relative flex flex-col items-center justify-center p-4 rounded-xl bg-surface/40 ring-1 ring-white/10 hover:bg-gradient-card hover:ring-accent-purple/30 transition-all duration-300 cursor-pointer"
    >
      <div className="relative mb-3">
        <div className="absolute inset-0 bg-gradient-to-r from-gradient-start/30 to-accent-purple/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Image
          src={src}
          width={50}  
          height={50} 
          alt={name}
          className="relative transform group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <p className="text-zinc-300 text-xs font-medium text-center group-hover:text-accent-purple transition-colors duration-300">
        {name}
      </p>
    </motion.div>
  );
};

export default SkillDataProvider;
