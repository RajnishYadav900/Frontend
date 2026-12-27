import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, School } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">
            <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <div className="space-y-8">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ x: 10 }}
              className="glass p-8 rounded-lg hover:glow transition-all border-l-4 border-blue-500"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <School className="w-5 h-5 text-blue-400" />
                    <h3 className="text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                  </div>

                  <p className="text-blue-300 text-lg font-semibold mb-2">
                    {edu.field}
                  </p>

                  <p className="text-gray-300 mb-2">{edu.institution}</p>

                  {edu.affiliated && (
                    <p className="text-sm text-gray-400 mb-3">
                      📍 {edu.affiliated}
                    </p>
                  )}

                  <div className="flex items-center gap-2 text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>{edu.year}</span>
                  </div>
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.2 + 0.2 }}
                  viewport={{ once: true }}
                  className="ml-4"
                >
                  <span
                    className={`px-4 py-2 rounded-full font-semibold text-sm ${
                      edu.status === 'Completed'
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-blue-500/20 text-blue-300'
                    }`}
                  >
                    {edu.status}
                  </span>
                </motion.div>
              </div>

              {/* Timeline connection */}
              {idx < EDUCATION.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  className="w-0.5 h-12 bg-gradient-to-b from-blue-500 to-purple-500 ml-2.5 mt-6 origin-top"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
