import React from 'react'
import BlogCard from '../sub/BlogCard'
import { getHashnodePosts } from '@/utils/hashnode'

const Blog = async () => {
  const posts = await getHashnodePosts('joanndegwa.hashnode.dev', 6)

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4" id="blog">
      <div className="max-w-7xl w-full">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
              Latest Articles
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl">
              Thoughts on software engineering, web development, and technology
            </p>
          </div>
          <a 
            href="https://joanndegwa.hashnode.dev" 
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface/60 ring-1 ring-white/10 text-zinc-100 font-semibold transition-all duration-300 hover:bg-surface/80 hover:ring-white/20"
          >
            View All
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {posts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
              {posts.map((post, index) => (
                <BlogCard
                  key={post.id}
                  title={post.title}
                  brief={post.brief}
                  coverImage={post.coverImage?.url}
                  url={post.url}
                  publishedAt={post.publishedAt}
                  readTime={post.readTimeInMinutes}
                  index={index}
                />
              ))}
            </div>
            
            <div className="flex justify-center mt-12">
              <a 
                href="https://joanndegwa.hashnode.dev" 
                target="_blank"
                rel="noopener noreferrer"
                className="md:hidden inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-surface/60 ring-1 ring-white/10 text-zinc-100 font-semibold transition-all duration-300 hover:bg-surface/80 hover:ring-white/20"
              >
                View All Articles
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface/60 ring-1 ring-white/10 mb-4">
              <svg className="w-8 h-8 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <p className="text-zinc-400 text-lg">
              No blog posts yet. Check back soon!
            </p>
            <p className="text-muted text-sm mt-2">
              Update your Hashnode username in Blog.tsx
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Blog
