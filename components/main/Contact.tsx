'use client'

import { motion } from 'framer-motion'
import { slideInFromLeft, slideInFromRight } from '@/utils/motion'
import { FaGithub, FaLinkedin, FaPaperPlane, FaFileDownload } from 'react-icons/fa'
import { useState } from 'react'

const resumeLink = {
  name: 'Resume',
  url: '/resume/JoanNdegwa_Resume.pdf', 
  icon: <FaFileDownload className="text-white text-2xl group-hover:text-accent-purple" />,
}

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/jnjerin',
    icon: <FaGithub className="text-white text-2xl hover:text-accent-purple" />,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/joannjerin',
    icon: <FaLinkedin className="text-white text-2xl hover:text-accent-purple" />,
  },
]

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to send message')
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 3000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen py-20 px-4" id="contact">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gradient-start/5 to-gradient-end/5 pointer-events-none" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={slideInFromLeft(0.3)}
        className='flex flex-col items-center justify-center mb-12'
      >
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gradient-start via-accent-purple to-gradient-end mb-4">
          Let&apos;s Work Together
        </h2>
        <p className="text-muted text-center text-lg max-w-md">
          Have a project in mind? Let&apos;s create something amazing together.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideInFromLeft(0.5)}
          className="backdrop-blur-lg bg-surface/60 p-8 rounded-2xl ring-1 ring-white/10 hover:ring-accent-purple/30 transition-all duration-300"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-zinc-300 text-sm font-medium">Your Name</label>
              <input
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-surface/40 ring-1 ring-white/10 focus:ring-2 focus:ring-accent-purple transition-all outline-none text-white placeholder:text-muted"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-zinc-300 text-sm font-medium">Email Address</label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-surface/40 ring-1 ring-white/10 focus:ring-2 focus:ring-accent-purple transition-all outline-none text-white placeholder:text-muted"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-zinc-300 text-sm font-medium">Message</label>
              <textarea
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-surface/40 ring-1 ring-white/10 focus:ring-2 focus:ring-accent-purple transition-all outline-none text-white placeholder:text-muted resize-none"
                placeholder="Your message..."
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className={`w-full py-4 bg-gradient-to-r from-gradient-start via-accent-purple to-gradient-end text-white rounded-lg flex items-center justify-center space-x-2 font-semibold transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              <FaPaperPlane className={`text-sm ${isSubmitting ? 'animate-bounce' : ''}`} />
            </motion.button>

            {submitStatus === 'success' && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-green-400 text-center font-medium"
              >
                ✓ Message sent successfully!
              </motion.p>
            )}
            {submitStatus === 'error' && (
              <motion.p 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-center font-medium"
              >
                ✗ Failed to send message. Please try again.
              </motion.p>
            )}
          </form>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideInFromRight(0.5)}
          className="backdrop-blur-lg bg-surface/60 p-8 rounded-2xl ring-1 ring-white/10 hover:ring-accent-purple/30 transition-all duration-300 h-fit"
        >
          <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-gradient-start to-gradient-end">
            Connect With Me
          </h3>
          <motion.a
            href={resumeLink.url}
            download
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center space-x-3 mb-8 p-4 bg-gradient-to-r from-gradient-start via-accent-purple to-gradient-end rounded-xl text-white font-semibold transition-all duration-300 shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.5)]"
          >
            <FaFileDownload className="text-white text-2xl transition-transform group-hover:rotate-12" />
            <span>Download Resume</span>
          </motion.a>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="group flex flex-col items-center justify-center rounded-xl bg-surface/40 ring-1 ring-white/10 p-6 hover:bg-gradient-card hover:ring-accent-purple/30 transition-all duration-300"
              >
                <div className="flex flex-col items-center gap-3">
                  {social.icon}
                  <p className="text-zinc-300 text-sm font-medium group-hover:text-accent-purple transition-colors">{social.name}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact
