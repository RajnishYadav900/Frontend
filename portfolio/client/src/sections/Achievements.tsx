import React from 'react'
import { motion } from 'framer-motion'
import { Award, Trophy, Zap } from 'lucide-react'
import { ACHIEVEMENTS } from '../data/portfolio'

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 bg-slate-950/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">
            <span className="gradient-text">Achievements</span> & Awards
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((achievement, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-lg hover:glow transition-all group"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg transition-all"
              >
                <Trophy className="w-8 h-8 text-white" />
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                {achievement.title}
              </h3>

              <p className="text-blue-300 text-sm mb-3 font-semibold">
                {achievement.organization}
              </p>

              <p className="text-gray-400 text-sm mb-4">
                {achievement.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-blue-500/20">
                <span className="text-xs text-gray-500">{achievement.date}</span>
                {achievement.certificate && (
                  <motion.a
                    href={achievement.certificate}
                    whileHover={{ scale: 1.05 }}
                    className="text-xs text-blue-400 hover:text-blue-300 font-semibold"
                  >
                    View Certificate
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}

          {/* Additional Achievement Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="glass p-8 rounded-lg hover:glow transition-all group"
          >
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg transition-all"
            >
              <Zap className="w-8 h-8 text-white" />
            </motion.div>

            <h3 className="text-xl font-bold text-white mb-2">Continuous Learning</h3>
            <p className="text-blue-300 text-sm mb-3 font-semibold">
              Self Development
            </p>
            <p className="text-gray-400 text-sm mb-4">
              Committed to continuous learning and skill development through projects and courses
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-blue-500/20">
              <span className="text-xs text-gray-500">2023 - Present</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
