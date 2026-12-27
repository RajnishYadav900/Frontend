# 🚀 Portfolio Installation & Setup Guide

Complete step-by-step instructions to get your portfolio running.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Clone & Navigate](#clone--navigate)
3. [MongoDB Setup](#mongodb-setup)
4. [Backend Setup](#backend-setup)
5. [Frontend Setup](#frontend-setup)
6. [Running the Application](#running-the-application)
7. [Testing the Contact Form](#testing-the-contact-form)
8. [Deployment](#deployment)
9. [Troubleshooting](#troubleshooting)

## Prerequisites

### System Requirements
- **Node.js**: v16 or higher
- **npm**: v7 or higher (comes with Node.js)
- **Git**: For version control
- **MongoDB**: Atlas account (recommended) or local installation

### Check Your Versions
```bash
node --version    # Should be v16+
npm --version     # Should be v7+
git --version
```

## Clone & Navigate

```bash
# Navigate to where you want to clone
cd ~/your-projects-folder

# Clone the repository (or use existing folder)
cd portfolio

# Check the current structure
ls -la
```

## MongoDB Setup

### Option A: MongoDB Atlas (Cloud - Recommended)

1. **Create MongoDB Atlas Account**
   - Visit https://www.mongodb.com/cloud/atlas
   - Sign up for free
   - Create an organization

2. **Create a Cluster**
   - Click "Create a Deployment"
   - Choose "M0 Free" tier
   - Select your region (preferably close to you)
   - Wait 5-10 minutes for cluster creation

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Create username and password
   - Choose "Scram" authentication
   - Add User

4. **Whitelist IP Address**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (0.0.0.0/0)
   - For production: Add specific IPs instead

5. **Get Connection String**
   - Go to "Databases"
   - Click "Connect" on your cluster
   - Choose "Connect with MongoDB Compass" or "Drivers"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<username>` with your database user

   Example:
   ```
   mongodb+srv://rajnish:password123@cluster0.mongodb.net/portfolio
   ```

### Option B: Local MongoDB (Development Only)

1. **Install MongoDB**
   - Visit https://docs.mongodb.com/manual/installation/
   - Follow OS-specific instructions

2. **Start MongoDB Service**
   ```bash
   # macOS (Homebrew)
   brew services start mongodb-community

   # Windows (if installed via MSI)
   Services -> MongoDB Community Server -> Start

   # Linux
   sudo systemctl start mongod
   ```

3. **Connection String**
   ```
   mongodb://localhost:27017/portfolio
   ```

## Backend Setup

### Step 1: Navigate to Server Directory
```bash
cd server
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
```bash
# Copy example file
cp .env.example .env

# Edit with your actual values
# Use your preferred editor (nano, vim, VS Code, etc.)
nano .env
```

### Step 4: Edit `.env` File

```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/portfolio

# Server Port
PORT=5000

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:5173

# Admin Secret (use a strong, random value)
ADMIN_SECRET=your-super-secret-admin-key-12345
```

### Step 5: Verify Connection

```bash
# Test if server starts
npm run dev
```

You should see:
```
✓ MongoDB connected successfully
✓ Server running on http://localhost:5000
✓ CORS enabled for: http://localhost:5173
```

Press `Ctrl+C` to stop the server.

## Frontend Setup

### Step 1: Navigate to Client Directory
```bash
cd ../client
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
```bash
# Copy example file
cp .env.example .env

# The default values should work for local development
cat .env
```

File should contain:
```
VITE_API_URL=http://localhost:5000
```

### Step 4: Test Build
```bash
npm run build
```

Should create a `dist` folder without errors.

## Running the Application

### Option A: Run Both Servers Together (Easiest)

**Terminal/PowerShell (from root `portfolio` directory):**
```bash
npm run dev
```

This will start:
- Backend on http://localhost:5000
- Frontend on http://localhost:5173

### Option B: Run Servers Separately (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

Wait for:
```
✓ MongoDB connected successfully
✓ Server running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Wait for:
```
VITE v... ready in ... ms
➜  Local:   http://localhost:5173/
```

### Access the Portfolio
Open your browser and visit: **http://localhost:5173**

## Testing the Contact Form

### 1. Navigate to Contact Section
- Scroll down or click "Contact" in navbar

### 2. Fill Out Form
- Name: Your name
- Email: your.email@gmail.com
- Phone: (optional)
- Subject: Test message
- Message: This is a test message from the contact form

### 3. Submit Form
- Click "Send Message"
- Should see success message

### 4. Verify in MongoDB

**Using MongoDB Compass:**
1. Download from https://www.mongodb.com/products/compass
2. Connect with your connection string
3. Navigate to `portfolio` database
4. Check `ContactMessage` collection

**Using MongoDB Atlas:**
1. Log in to https://www.mongodb.com/cloud/atlas
2. Go to your cluster
3. Click "Browse Collections"
4. Check the contact messages

### 5. Check Console Logs
- Backend terminal should show the received message
- Frontend console (F12) should show success notification

## Deployment

### Deploy Frontend (Vercel)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd client
   vercel
   ```

3. **Follow the prompts and configure environment variables**

### Deploy Backend (Heroku)

1. **Create Heroku Account**
   - Visit https://www.heroku.com
   - Sign up

2. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku

   # Windows (download installer)
   # https://devcenter.heroku.com/articles/heroku-cli
   ```

3. **Deploy**
   ```bash
   cd server
   heroku login
   heroku create your-app-name
   git push heroku main
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set ADMIN_SECRET=your_secret
   heroku config:set CLIENT_URL=https://your-vercel-app.vercel.app
   ```

### Environment Variables for Production

Update frontend `.env`:
```
VITE_API_URL=https://your-heroku-app.herokuapp.com
```

## Troubleshooting

### "MONGODB_URI is not defined"
**Solution:**
- Check `server/.env` file exists
- Verify `MONGODB_URI` value is correct
- Restart backend server after changing .env

### "Cannot POST /api/contact"
**Solution:**
- Check backend is running on port 5000
- Verify `CLIENT_URL` in server .env matches frontend URL
- Check CORS settings in `server/server.js`

### "Failed to fetch from localhost:5000"
**Solution:**
- Check backend server is running: `npm run dev` in server folder
- Verify port 5000 is not blocked by firewall
- Check `VITE_API_URL` in `client/.env`

### Port Already in Use
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess  # Windows

# Kill the process
kill -9 <PID>  # macOS/Linux
Stop-Process -Id <PID>  # Windows
```

### "npm command not found"
**Solution:**
- Reinstall Node.js from https://nodejs.org
- Restart terminal after installation

### Build Errors
**Solution:**
```bash
# Clear everything and reinstall
rm -rf node_modules package-lock.json
npm install

# Try build again
npm run build
```

### Database Connection Timeout
**Solution:**
- Check internet connection
- Verify MongoDB URI syntax
- For Atlas: Check IP whitelist includes your current IP
- Test connection with MongoDB Compass

### "Cannot find module" errors
**Solution:**
```bash
# Make sure you're in correct directory
cd client  # or cd server

# Reinstall dependencies
npm install

# Check for typos in import statements
```

## Next Steps

1. **Customize Portfolio Content**
   - Update `client/src/data/portfolio.ts` with your info
   - Add your actual projects
   - Update skills and education

2. **Add Profile Photo**
   - Save your photo to `client/public/profile.jpg`
   - Update import path in Hero section

3. **Configure Social Links**
   - Update `SOCIAL_LINKS` in `client/src/data/portfolio.ts`
   - Add your GitHub, LinkedIn, email

4. **Add CV**
   - Place CV.pdf in `client/public/CV.pdf`
   - Update download link in Hero section

5. **Setup Email Notifications** (Optional)
   - Configure Nodemailer in backend
   - Add email credentials to .env

6. **Custom Domain**
   - After deploying to Vercel/Heroku
   - Configure custom domain in provider settings

## Security Reminders

✅ **DO:**
- Use strong admin secrets
- Keep `.env` files out of version control
- Use environment variables for all secrets
- Validate input on both frontend and backend
- Keep dependencies updated: `npm audit fix`

❌ **DON'T:**
- Commit `.env` files to git
- Use same password for admin and MongoDB
- Expose MongoDB credentials to frontend
- Use test passwords in production
- Leave debug logging in production

## Support & Help

### Common Issues
- Check [Backend Troubleshooting](#troubleshooting)
- Review `.env` configuration
- Check browser console (F12) for frontend errors
- Check terminal output for backend errors

### Getting Help
1. Check README.md
2. Review SETUP_INSTRUCTIONS.md
3. Check GitHub Issues
4. Contact: rajnish@example.com

## Congratulations! 🎉

Your portfolio is now live! Next steps:
- Customize with your information
- Add projects and photos
- Share your portfolio URL
- Continue building and improving

---

**Last Updated:** 2026-08-12
**Maintained by:** Rajnish Kumar Yadav
