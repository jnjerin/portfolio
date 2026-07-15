'use client'

import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
import { slideInFromLeft } from '@/utils/motion'

interface BlogCardProps {
  title: string
  brief: string
  coverImage?: string
  url: string
  publishedAt: string
  readTime: number
  index: number
}

const BlogCard = ({ title, brief, coverImage, url, publishedAt, readTime, index }: BlogCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      variants={slideInFromLeft(index * 0.1)}
      initial="hidden"
      animate="visible"
      className="group block overflow-hidden rounded-2xl bg-surface/40 ring-1 ring-white/10 transition-all duration-300 hover:bg-surface/60 hover:ring-white/20 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
    >
      {coverImage && (
        <div className="relative overflow-hidden aspect-video">
          <Image
            src={coverImage}
            alt={title}
            width={800}
            height={450}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center gap-3 text-sm text-muted mb-3">
          <time>{formatDate(publishedAt)}</time>
          <span>·</span>
          <span>{readTime} min read</span>
        </div>
        
        <h3 className="text-xl font-semibold text-zinc-100 mb-3 group-hover:text-accent transition-colors line-clamp-2">
          {title}
        </h3>
        
        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
          {brief}
        </p>
        
        <div className="flex items-center gap-2 mt-4 text-accent font-medium">
          <span>Read Article</span>
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </motion.a>
  )
}

export default BlogCard
