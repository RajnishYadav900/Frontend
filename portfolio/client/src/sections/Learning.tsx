import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, CheckCircle, Circle } from 'lucide-react'
import { LEARNING } from '../data/portfolio'

const Learning: React.FC = () => {
  return (
    <section id="learning" className="py-20 bg-slate-950/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">
            <span className="gradient-text">Courses</span> & Learning
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Completed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Completed</h3>
            </div>

            <div className="space-y-4">
              {LEARNING.completed.map((course, idx) => (
                <motion.div
                  key={course}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 10 }}
                  className="glass p-4 rounded-lg hover:glow transition-all flex items-center gap-3 cursor-pointer"
                >
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300 font-semibold">{course}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* In Progress */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">Currently Learning</h3>
            </div>

            <div className="space-y-4">
              {LEARNING.inProgress.map((course, idx) => (
                <motion.div
                  key={course}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: -10 }}
                  className="glass p-4 rounded-lg hover:glow transition-all flex items-center gap-3 cursor-pointer"
                >
                  <Circle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300 font-semibold">{course}</span>
                </motion.div>
              ))}
            </div>

            {/* Progress Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-8 p-4 glass rounded-lg"
            >
              <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-gray-300">
                  Learning Progress
                </span>
                <span className="text-sm font-semibold text-blue-400">65%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '65%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Learning
