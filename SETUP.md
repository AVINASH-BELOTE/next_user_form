# MongoDB Setup Guide

## Quick Setup Steps

### Step 1: Create `.env.local` File

Create a file named `.env.local` in the root directory (same folder as `package.json`) with the following content:

**For Local MongoDB:**
```env
MONGODB_URI=mongodb://localhost:27017/nextpform
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nextpform?retryWrites=true&w=majority
```

### Step 2: Set Up MongoDB

#### Option A: Local MongoDB Setup

1. **Install MongoDB** (if not already installed):
   - Download from: https://www.mongodb.com/try/download/community
   - Or use: `choco install mongodb` (Windows with Chocolatey)

2. **Start MongoDB Service**:
   - **Windows**: MongoDB should start automatically as a service
   - Check if running: Open Services (services.msc) and look for "MongoDB"
   - Or start manually: `net start MongoDB`

3. **Verify MongoDB is Running**:
   - Open Command Prompt
   - Run: `mongosh` or `mongo` (depending on version)
   - If it connects, MongoDB is running

#### Option B: MongoDB Atlas Setup (Cloud - Recommended for Beginners)

1. **Create Free Account**:
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up for free

2. **Create a Cluster**:
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create"

3. **Create Database User**:
   - Go to "Database Access" in left menu
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter username and password (save these!)
   - Click "Add User"

4. **Whitelist Your IP**:
   - Go to "Network Access" in left menu
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Or add your specific IP address
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" in left menu
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `nextpform`

### Step 3: Set Up Database in MongoDB Compass

1. **Download MongoDB Compass** (if not installed):
   - Download from: https://www.mongodb.com/try/download/compass

2. **Connect to MongoDB**:
   - Open MongoDB Compass
   - Paste your connection string (same as in `.env.local`)
   - Click "Connect"

3. **Create Database and Collection**:
   - Click "Create Database" button
   - Database Name: `nextpform`
   - Collection Name: `users`
   - Click "Create Database"

   **OR** (MongoDB will auto-create when first document is inserted):
   - Just connect to MongoDB
   - The database and collection will be created automatically when you submit the form

### Step 4: Restart Next.js Server

After creating `.env.local`:
1. Stop the server (Ctrl+C in terminal)
2. Start again: `npm run dev`

### Step 5: Test the Application

1. Open http://localhost:3000
2. Fill out the form with name and email
3. Click "Submit"
4. Check MongoDB Compass - you should see the data in `nextpform` database → `users` collection

## Troubleshooting

### Error: "MONGODB_URI environment variable not defined"
- **Solution**: Create `.env.local` file in root directory with `MONGODB_URI=...`

### Error: "Cannot connect to MongoDB"
- **Local MongoDB**: 
  - Check if MongoDB service is running: `services.msc` → look for MongoDB
  - Start MongoDB: `net start MongoDB`
  - Verify connection: `mongosh` should connect
- **MongoDB Atlas**:
  - Check your IP is whitelisted in Network Access
  - Verify username and password in connection string
  - Check cluster is not paused

### Error: "Database not found" or "Collection not found"
- **Solution**: This is normal! MongoDB will auto-create the database and collection when you insert the first document. Just submit the form and it will be created.

### Still Getting 500 Errors?
1. Check the terminal/console where `npm run dev` is running - it will show the actual error
2. Verify `.env.local` file exists and has correct format (no quotes around the URI)
3. Make sure MongoDB is actually running and accessible
4. For Atlas: Check that your connection string has the correct password and database name

## Connection String Examples

**Local MongoDB:**
```
mongodb://localhost:27017/nextpform
```

**MongoDB Atlas:**
```
mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/nextpform?retryWrites=true&w=majority
```

**Important Notes:**
- No spaces around the `=` sign
- No quotes needed
- Replace `myuser` and `mypassword` with your actual credentials
- Replace `cluster0.xxxxx` with your actual cluster address
