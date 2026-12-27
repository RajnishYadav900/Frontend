# Rajnish Kumar Yadav - Professional Portfolio

![Portfolio](https://img.shields.io/badge/status-active-success)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-16+-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

A modern, responsive, full-stack portfolio website built with React, Node.js, Express, and MongoDB. Features include dynamic sections, project showcase, contact form with backend integration, and a professional cybersecurity-focused design.

## ✨ Features

### Frontend
- ✅ Responsive design (Mobile, Tablet, Desktop)
- ✅ Dark futuristic theme with glassmorphism effects
- ✅ Smooth scroll animations (Framer Motion)
- ✅ Dynamic typing effect for roles
- ✅ Project filtering and modal
- ✅ GitHub integration (API-based repository display)
- ✅ Functional contact form with validation
- ✅ Modern UI with Tailwind CSS
- ✅ SEO optimized
- ✅ Performance optimized

### Backend
- ✅ Express.js REST API
- ✅ MongoDB integration with Mongoose
- ✅ Contact form submission with validation
- ✅ Input sanitization
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Admin routes for message management
- ✅ Environment variables for security

### Sections Included
1. **Hero** - Compelling introduction with CTA
2. **About** - Professional background and highlights
3. **Skills** - Technical skills with proficiency levels
4. **Projects** - Filterable project showcase with modals
5. **Education** - Timeline of educational background
6. **Achievements** - Awards and accomplishments
7. **Experience & Activities** - Professional activities
8. **Learning** - Completed and in-progress courses
9. **Cybersecurity** - Security expertise and focus
10. **GitHub** - GitHub repositories and stats
11. **Services** - Professional services offered
12. **Contact** - Functional contact form with backend integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (Atlas or local)
- Git

### Installation

1. **Clone the repository**
```bash
cd portfolio
```

2. **Install all dependencies**
```bash
npm run install:all
```

3. **Setup Environment Variables**

**Server (.env):**
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/portfolio
PORT=5000
CLIENT_URL=http://localhost:5173
ADMIN_SECRET=your-secure-admin-secret-key
```

**Client (.env):**
```bash
cd ../client
cp .env.example .env
```

Edit `client/.env`:
```
VITE_API_URL=http://localhost:5000
```

### Running the Application

#### Option 1: Run Both Servers Together
```bash
npm run dev
```

#### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📁 Project Structure

```
portfolio/
│
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── BackToTop.tsx
│   │   ├── sections/         # Page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Achievements.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Learning.tsx
│   │   │   ├── Cybersecurity.tsx
│   │   │   ├── GitHub.tsx
│   │   │   ├── Services.tsx
│   │   │   └── Contact.tsx
│   │   ├── data/
│   │   │   ├── portfolio.ts  # Static data
│   │   │   └── api.ts        # API services
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .env.example
│
├── server/                    # Node.js Backend
│   ├── models/
│   │   └── ContactMessage.js # MongoDB schema
│   ├── routes/
│   │   ├── contact.js        # Contact form endpoint
│   │   └── admin.js          # Admin endpoints
│   ├── middleware/
│   │   ├── sanitizer.js      # Input sanitization
│   │   └── auth.js           # Authentication
│   ├── server.js             # Main server file
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── .gitignore
├── package.json              # Root package.json
├── README.md                 # This file
└── SETUP_INSTRUCTIONS.md     # Detailed setup guide
```

## 🗄️ Database Schema

### ContactMessage Model
```javascript
{
  name: String (required, 2-100 chars),
  email: String (required, valid email),
  phone: String (optional),
  subject: String (required, 3-200 chars),
  message: String (required, 10-5000 chars),
  isRead: Boolean (default: false),
  createdAt: Date (auto-indexed),
  updatedAt: Date (auto)
}
```

## 🔌 API Endpoints

### Contact Endpoints
- **POST** `/api/contact` - Submit contact form
  - Body: `{ name, email, phone?, subject, message }`
  - Returns: `{ success, message, data }`

### Admin Endpoints (Protected)
- **GET** `/api/admin/messages` - Get all messages
  - Header: `Authorization: Bearer {ADMIN_SECRET}`
  - Returns: `{ success, count, data }`

- **GET** `/api/admin/messages/:id` - Get single message
  - Returns: `{ success, data }`

- **PATCH** `/api/admin/messages/:id/read` - Mark as read
  - Returns: `{ success, message, data }`

- **DELETE** `/api/admin/messages/:id` - Delete message
  - Returns: `{ success, message }`

## 🛡️ Security Features

- ✅ Input validation on frontend and backend
- ✅ Input sanitization to prevent XSS
- ✅ CORS configuration
- ✅ Rate limiting on contact endpoint
- ✅ Environment variables for sensitive data
- ✅ No hardcoded credentials
- ✅ MongoDB credentials never exposed to frontend
- ✅ Secure error handling
- ✅ Admin authentication for message access

## 🎨 Design Features

- **Dark Futuristic Theme** - Blue and black gradient backgrounds
- **Glassmorphism** - Modern frosted glass effect cards
- **Smooth Animations** - Framer Motion for engaging transitions
- **Responsive Typography** - Scales perfectly on all devices
- **Glow Effects** - Subtle glowing elements for visual appeal
- **Hover Interactions** - Interactive hover states on all elements
- **Accessibility** - Semantic HTML, focus states, proper labels

## 📱 Responsive Breakpoints

- Mobile: 320px and up
- Tablet: 768px and up
- Laptop: 1024px and up
- Desktop: 1440px and up

## 🔧 Configuration

### MongoDB Atlas Setup
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Create a database user
4. Add IP to whitelist
5. Get connection string
6. Add to `server/.env` as `MONGODB_URI`

### GitHub API Integration
The portfolio automatically fetches repositories from GitHub public API (no authentication required for public repos).

### Email Notifications (Optional)
Configure email service in `server/config/email.js` for contact form notifications.

## 🚀 Build & Deployment

### Build for Production

**Frontend:**
```bash
cd client
npm run build
```

**Backend:**
No build needed, runs directly with Node.js.

### Deployment Options

#### Frontend (Vercel)
```bash
npm install -g vercel
cd client
vercel
```

#### Backend (Heroku)
```bash
heroku create your-app-name
git push heroku main
```

## 📊 Performance Optimization

- ✅ Code splitting with React
- ✅ Lazy loading images
- ✅ Optimized CSS with Tailwind
- ✅ Minimized re-renders with React hooks
- ✅ Efficient API calls
- ✅ Gzip compression

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify `MONGODB_URI` format
- Check IP whitelist in MongoDB Atlas
- Ensure network is active

### CORS Errors
- Verify `CLIENT_URL` in server `.env`
- Check API endpoint URLs in client

### GitHub API Rate Limit
- GitHub allows 60 requests/hour for unauthenticated requests
- Consider adding GitHub token for higher limits

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf client/.vite`
- Check TypeScript errors: `npm run build`

## 📝 Environment Variables

### Server Required
- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `CLIENT_URL` - Frontend URL for CORS
- `ADMIN_SECRET` - Secret key for admin access

### Client Optional
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000)

## 🎓 Technology Stack

**Frontend:**
- React 18.2
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React (Icons)
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Express Validator
- Helmet (Security)
- CORS
- Rate Limit

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Rajnish Kumar Yadav**
- Location: Kathmandu, Nepal
- Education: BIT (Hons) - Lincoln International College
- Email: rajnish@example.com
- GitHub: [@rajnishyadav](https://github.com/rajnishyadav)
- LinkedIn: [Rajnish Kumar Yadav](https://linkedin.com/in/rajnishyadav)

## 🤝 Contributing

This is a personal portfolio, but feel free to fork it and customize for your own use.

## 📚 Resources & Documentation

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Express.js](https://expressjs.com)
- [MongoDB](https://docs.mongodb.com)
- [Vite](https://vitejs.dev)

## ✅ Final Checklist

- [x] Responsive design across all devices
- [x] Dark futuristic theme implemented
- [x] All sections created and styled
- [x] Contact form with backend integration
- [x] MongoDB integration
- [x] GitHub API integration
- [x] Security best practices
- [x] Performance optimized
- [x] Accessibility considered
- [x] SEO metadata
- [x] Comprehensive documentation

## 📞 Support

For issues or questions, please reach out via:
- Email: rajnish@example.com
- GitHub Issues: [Project Issues](https://github.com/rajnishyadav/portfolio/issues)

---

**Built with ❤️ by Rajnish Kumar Yadav**
