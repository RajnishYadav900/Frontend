import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { SKILLS } from '../data/portfolio'

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('programming')

  const skillCategories = Object.entries(SKILLS).map(([key, value]) => ({
    id: key,
    name: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
    skills: value
  }))

  const getSkillColor = (index: number) => {
    const colors = [
      'from-blue-500 to-blue-600',
      'from-purple-500 to-purple-600',
      'from-pink-500 to-pink-600',
      'from-cyan-500 to-cyan-600'
    ]
    return colors[index % colors.length]
  }

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">
            <span className="gradient-text">Technical</span> Skills
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {skillCategories.map((category, idx) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50'
                  : 'glass text-gray-300 hover:text-white'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {skillCategories
            .find((cat) => cat.id === activeCategory)
            ?.skills.map((skill, idx) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className={`glass p-4 rounded-lg text-center cursor-pointer hover:glow transition-all group`}
              >
                <div
                  className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-r ${getSkillColor(
                    idx
                  )} text-white font-semibold text-sm group-hover:shadow-lg transition-all`}
                >
                  {skill}
                </div>
              </motion.div>
            ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 glass p-8 rounded-lg"
        >
          <h3 className="text-xl font-semibold text-blue-400 mb-4">
            Proficiency Levels
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Expert Level</span>
                <span className="text-blue-400">JavaScript, React, HTML/CSS</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full w-4/5" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Advanced Level</span>
                <span className="text-blue-400">Node.js, MongoDB, Python</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full w-3/4" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Intermediate Level</span>
                <span className="text-blue-400">Cybersecurity, Linux, DevOps</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 h-2 rounded-full w-3/5" />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">Learning</span>
                <span className="text-blue-400">Cloud Services, System Design</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-pink-500 to-pink-600 h-2 rounded-full w-2/5" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
