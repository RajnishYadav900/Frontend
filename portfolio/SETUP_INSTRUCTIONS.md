# Portfolio Setup Instructions

This document outlines the migration to a full-stack portfolio application.

## Project Structure

The portfolio has been restructured into:

```
portfolio/
├── client/                    # React frontend
├── server/                    # Node.js/Express backend
├── .env.example              # Environment variables template
└── README.md                 # Project documentation
```

## Installation & Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn
- MongoDB (Atlas or local)

### Backend Setup

1. Navigate to server directory:
   ```bash
   cd server
   npm install
   ```

2. Create `.env` file in server directory:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   CLIENT_URL=http://localhost:5173
   ```

3. Start backend:
   ```bash
   npm run dev
   ```

Backend will run on: `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
   ```bash
   cd client
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

Frontend will run on: `http://localhost:5173`

## Environment Variables

Copy `.env.example` and create `.env` files in both `server` and `client` directories.

**Server .env:**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
PORT=5000
CLIENT_URL=http://localhost:5173
```

**Client .env (if needed):**
```
VITE_API_URL=http://localhost:5000
```

## MongoDB Setup

### Option 1: MongoDB Atlas (Recommended)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Add to .env as MONGODB_URI

### Option 2: Local MongoDB
1. Install MongoDB locally
2. Use: `mongodb://localhost:27017/portfolio`

## Running the Project

Terminal 1 (Backend):
```bash
cd server
npm run dev
```

Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

Then open: http://localhost:5173

## Building for Production

Frontend:
```bash
cd client
npm run build
```

Backend:
```bash
cd server
npm run build
```

## API Endpoints

- `POST /api/contact` - Submit contact form
- `GET /api/admin/messages` - Get contact messages (requires auth)
- `PATCH /api/admin/messages/:id/read` - Mark message as read

## Security Notes

- Never commit `.env` files
- Use environment variables for all sensitive data
- Input validation is performed on both frontend and backend
- MongoDB credentials are never exposed to frontend
- Contact messages are protected from public access

## Troubleshooting

If you encounter issues:
1. Ensure both terminals are running (backend + frontend)
2. Check .env files are configured correctly
3. Verify MongoDB connection
4. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
5. Check browser console for frontend errors
6. Check terminal output for backend errors
