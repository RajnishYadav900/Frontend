import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Star, GitFork, Eye } from 'lucide-react'
import { githubService } from '../data/api'

interface Repository {
  id: number
  name: string
  description: string
  html_url: string
  stargazers_count: number
  forks_count: number
  watchers_count: number
  language: string
}

const GitHub: React.FC = () => {
  const [repos, setRepos] = useState<Repository[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<any>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const reposData = await githubService.getUserRepos('rajnishyadav')
        const statsData = await githubService.getUserStats('rajnishyadav')
        
        setRepos(reposData.slice(0, 6))
        setStats(statsData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching GitHub data:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <section id="github" className="py-20 bg-slate-950/30">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">GitHub</span> & Projects
          </h2>
          <p className="text-gray-400 mb-12">
            Check out my repositories and contributions on GitHub
          </p>
        </motion.div>

        {/* GitHub Profile Link */}
        <motion.a
          href="https://github.com/rajnishyadav"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          className="glass p-6 rounded-lg mb-12 flex items-center justify-between hover:glow transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
              <Github className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                @rajnishyadav
              </h3>
              <p className="text-gray-400 text-sm">View my complete GitHub profile</p>
            </div>
          </div>
          <motion.div
            whileHover={{ x: 10 }}
            className="text-blue-400 group-hover:text-blue-300 transition-colors"
          >
            →
          </motion.div>
        </motion.a>

        {/* Stats (if loaded) */}
        {stats && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {[
              { label: 'Repositories', value: stats.public_repos },
              { label: 'Followers', value: stats.followers },
              { label: 'Following', value: stats.following },
              { label: 'Contributions', value: stats.public_repos }
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass p-4 rounded-lg text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-blue-400 mb-1"
                >
                  {stat.value}
                </motion.div>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Repositories Grid */}
        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="glass p-6 rounded-lg h-48 bg-gradient-to-br from-blue-500/5 to-purple-500/5 animate-pulse"
              />
            ))}
          </motion.div>
        ) : repos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, idx) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="glass p-6 rounded-lg hover:glow transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <Github className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
                  <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-300">
                    {repo.language || 'Other'}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors line-clamp-1">
                  {repo.name}
                </h3>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {repo.description || 'No description'}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-blue-500/20 text-xs text-gray-400">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      <span>{repo.stargazers_count}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      <span>{repo.forks_count}</span>
                    </div>
                  </div>
                  <div className="text-blue-400">→</div>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-12 rounded-lg text-center"
          >
            <p className="text-gray-400">
              Unable to load repositories. Visit{' '}
              <a
                href="https://github.com/rajnishyadav"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300"
              >
                GitHub Profile
              </a>
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default GitHub
