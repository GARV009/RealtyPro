# Estate Management Project

## Project Overview
A full-stack real estate management application built with:
- **Frontend**: React 18 + Vite + Redux + Tailwind CSS + Firebase
- **Backend**: Node.js + Express + MongoDB
- **Database**: MongoDB (requires setup)

## Current Setup Status
✅ Frontend configured to run on 0.0.0.0:5000  
✅ Vite configured to proxy /api requests to backend  
✅ Backend configured to serve built frontend  
❌ **MISSING: MongoDB connection string**  

## What's Needed to Run

### 1. MongoDB Setup (REQUIRED)
This project requires MongoDB. Choose one:

**Option A: MongoDB Atlas (Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account and cluster
3. Get your connection string (format: `mongodb+srv://username:password@cluster.mongodb.net/estate`)
4. Add the connection string as an environment variable `MONGO`

**Option B: Local MongoDB**
- If running locally, ensure MongoDB is running on `mongodb://localhost:27017/estate`

### 2. Set Environment Variables
The backend needs these environment variables (in Replit Secrets tab):
- `MONGO`: Your MongoDB connection string
- `JWT_SECRET`: JWT signing secret (default: `mySuperSecretKey123!@#`)

### 3. Run the Application
Once MongoDB is configured:
1. Set the environment variables
2. The workflow will automatically start and build the frontend
3. Access the app at the Replit preview URL

## Project Structure
```
├── api/                    # Express backend
│   ├── controllers/        # API logic
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   └── index.js           # Server entry point
├── client/                # React frontend (Vite)
│   ├── src/              # React components and pages
│   └── vite.config.js    # Vite configuration
└── package.json          # Root package with build scripts
```

## Architecture
- Backend serves on PORT (default 5000)
- Backend serves built React frontend from `/client/dist`
- API routes available at `/api/*`
- Frontend proxies dev requests to backend

## Recent Setup Changes
- Updated vite.config.js to allow all hosts (Replit requirement)
- Configured host as 0.0.0.0 for Replit compatibility
- Updated API proxy to point to backend server
- Created environment files for development
