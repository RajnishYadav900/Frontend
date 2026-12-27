import React from 'react'
import { motion } from 'framer-motion'
import { Shield, AlertCircle } from 'lucide-react'
import { CYBERSECURITY_TOPICS } from '../data/portfolio'

const Cybersecurity: React.FC = () => {
  return (
    <section id="cybersecurity" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Cybersecurity</span> & Security Focus
          </h2>
          <p className="text-gray-400 mb-12 max-w-3xl">
            Passionate about building secure applications and learning ethical hacking.
            All security activities and testing are performed only on systems where I
            have proper authorization.
          </p>
        </motion.div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {CYBERSECURITY_TOPICS.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="glass p-6 rounded-lg hover:glow transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center"
                >
                  <Shield className="w-6 h-6 text-red-400" />
                </motion.div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                  {group.category}
                </h3>
              </div>

              <div className="space-y-2">
                {group.topics.map((topic) => (
                  <motion.div
                    key={topic}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 text-gray-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                    <span className="text-sm">{topic}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-lg border-l-4 border-red-500 bg-red-500/5"
        >
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Important Notice</h3>
              <p className="text-gray-300">
                All cybersecurity activities, security testing, and penetration testing
                are performed <strong>only on systems where I have explicit authorization</strong>.
                I follow ethical hacking principles and adhere to legal and regulatory requirements.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Future Learning */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 glass p-8 rounded-lg"
        >
          <h3 className="text-xl font-bold text-white mb-4">
            Future Security Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Advanced Penetration Testing',
              'Cloud Security',
              'Secure Coding Practices',
              'Security Certifications (CEH, OSCP)',
              'Vulnerability Assessment',
              'Incident Response'
            ].map((goal, idx) => (
              <motion.div
                key={goal}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="text-gray-300">{goal}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Cybersecurity
