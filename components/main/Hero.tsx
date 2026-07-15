import React from 'react'
import HeroContent from '@/components/sub/HeroContent'
import AboutMe from '@/components/sub/AboutMe'

export const Hero = () => {
  return (
    <div className='relative flex flex-col h-full w-full' id="home">
        <HeroContent />
        <AboutMe />
    </div>
  )
}

