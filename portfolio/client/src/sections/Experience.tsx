import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Code, Laptop } from 'lucide-react'

const Experience: React.FC = () => {
  const activities = [
    {
      title: 'Full-Stack Development Projects',
      company: 'Personal & Academic',
      duration: '2023 - Present',
      description: 'Building complete web applications using React, Node.js, and MongoDB',
      icon: Laptop
    },
    {
      title: 'Frontend Development',
      company: 'Learning & Practice',
      duration: '2023 - Present',
      description: 'Creating responsive, modern UI with React, Tailwind CSS, and Framer Motion',
      icon: Code
    },
    {
      title: 'Technical Learning',
      company: 'Self Development',
      duration: '2023 - Present',
      description: 'Continuously learning Data Structures, Algorithms, and System Design',
      icon: Briefcase
    }
  ]

  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Experience</span> & Activities
          </h2>
          <p className="text-gray-400 mb-12">
            While I'm still pursuing my BIT (Hons) degree, I'm actively building
            real-world projects and developing professional skills.
          </p>
        </motion.div>

        <div className="space-y-6">
          {activities.map((activity, idx) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ x: 10 }}
                className="glass p-6 rounded-lg hover:glow transition-all"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {activity.title}
                    </h3>
                    <p className="text-blue-300 font-semibold mb-1">
                      {activity.company}
                    </p>
                    <p className="text-sm text-gray-400 mb-3">{activity.duration}</p>
                    <p className="text-gray-300">{activity.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 glass p-6 rounded-lg border-l-4 border-blue-500"
        >
          <p className="text-gray-300">
            💡 <strong>Note:</strong> I'm actively seeking opportunities to apply my
            skills in real-world projects. Open to internships, freelance work, and
            collaborations in full-stack development and cybersecurity.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
