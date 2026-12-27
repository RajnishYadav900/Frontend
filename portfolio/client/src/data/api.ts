import axios, { AxiosInstance } from 'axios'
import { API_BASE_URL } from './portfolio'

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const contactService = {
  submit: async (data: {
    name: string
    email: string
    phone?: string
    subject: string
    message: string
  }) => {
    try {
      const response = await api.post('/api/contact', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to submit contact form' }
    }
  }
}

export const githubService = {
  getUserRepos: async (username: string) => {
    try {
      const response = await axios.get(`https://api.github.com/users/${username}/repos`, {
        params: {
          sort: 'stars',
          direction: 'desc',
          per_page: 6
        }
      })
      return response.data
    } catch (error) {
      console.error('Error fetching GitHub repos:', error)
      return []
    }
  },

  getUserStats: async (username: string) => {
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`)
      return response.data
    } catch (error) {
      console.error('Error fetching GitHub stats:', error)
      return null
    }
  }
}

export default api
