import React from 'react'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { SERVICES } from '../data/portfolio'

const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    const icons: { [key: string]: any } = {
      Code2: Icons.Code2,
      Layout: Icons.Layout,
      Zap: Icons.Zap,
      Palette: Icons.Palette,
      Database: Icons.Database,
      Server: Icons.Server,
      Shield: Icons.Shield
    }
    return icons[iconName] || Icons.Code2
  }

  return (
    <section id="services" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Services</span> I Offer
          </h2>
          <p className="text-gray-400 mb-12 max-w-2xl">
            I provide a range of technical services to help you build modern,
            secure, and scalable web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const IconComponent = getIcon(service.icon)
            return (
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
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-lg transition-all"
                >
                  <IconComponent className="w-7 h-7 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                  className="h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mt-4"
                />
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 text-center glass p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Interested in Working Together?
          </h3>
          <p className="text-gray-400 mb-6">
            Let's discuss your project needs and how I can help bring your ideas to life.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-primary inline-block"
          >
            Start a Conversation
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
