import React from 'react'
import { motion } from 'framer-motion'
import { Code, Lightbulb, Zap, Award } from 'lucide-react'

const About: React.FC = () => {
  const highlights = [
    { icon: Code, title: 'Full-Stack Developer', desc: 'React, Node.js, MongoDB' },
    { icon: Lightbulb, title: 'Problem Solver', desc: 'DSA & System Design' },
    { icon: Zap, title: 'Fast Learner', desc: 'Always exploring new tech' },
    { icon: Award, title: 'Detail Oriented', desc: 'Quality & Security' }
  ]

  return (
    <section id="about" className="py-20 bg-slate-950/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">
            <span className="gradient-text">About</span> Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I'm a BIT (Hons) student at Lincoln International College, Kathmandu,
              passionate about building modern, secure, and scalable web applications.
              My journey in technology has been driven by curiosity and a commitment
              to continuous learning.
            </p>

            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              With a strong foundation in full-stack development and growing expertise
              in cybersecurity, I combine technical excellence with security awareness.
              I love solving complex problems and exploring how different technologies
              work together to create impactful solutions.
            </p>

            <div className="space-y-3">
              {[
                'BIT (Hons) - Bachelor of Information Technology',
                'Full-Stack Development with React & Node.js',
                'Cybersecurity & Ethical Hacking',
                'Python | JavaScript | Data Structures & Algorithms',
                'Problem Solving & System Design'
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <p className="text-gray-300">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="glass p-6 rounded-lg hover:glow transition-all"
                >
                  <Icon className="w-8 h-8 text-blue-400 mb-3" />
                  <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
