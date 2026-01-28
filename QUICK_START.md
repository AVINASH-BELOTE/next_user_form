# Quick Start - Fix 500 Errors

## The Problem
You're getting 500 errors because MongoDB connection is not configured.

## The Solution (3 Steps)

### Step 1: Create `.env.local` File

In the root folder (where `package.json` is), create a new file named `.env.local`

**Copy and paste this into `.env.local`:**

For **Local MongoDB** (if MongoDB is installed on your computer):
```env
MONGODB_URI=mongodb://localhost:27017/nextpform
```

For **MongoDB Atlas** (cloud database - recommended):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nextpform?retryWrites=true&w=majority
```
*(Replace username, password, and cluster with your actual MongoDB Atlas credentials)*

### Step 2: Set Up MongoDB

#### If Using Local MongoDB:
1. Make sure MongoDB is running
   - Windows: Open Services (Win+R → `services.msc`) → Find "MongoDB" → Start if stopped
   - Or run in terminal: `mongod`

#### If Using MongoDB Atlas (Easier):
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create free account
3. Create a free cluster (M0)
4. Create database user (username + password)
5. Whitelist your IP (or allow from anywhere for dev)
6. Get connection string and use it in `.env.local`

### Step 3: Set Up Database in MongoDB Compass

1. **Download MongoDB Compass** (if needed): https://www.mongodb.com/try/download/compass
2. **Open MongoDB Compass**
3. **Connect** using the same connection string from `.env.local`
4. **Create Database** (optional - will auto-create):
   - Click "Create Database"
   - Database: `nextpform`
   - Collection: `users`
   - Click "Create Database"

   **OR** - Just connect. The database will be created automatically when you submit the form!

### Step 4: Restart Server

1. **Stop** the server: Press `Ctrl+C` in the terminal
2. **Start** again: `npm run dev`

### Step 5: Test

1. Go to http://localhost:3000
2. Fill the form and submit
3. Check MongoDB Compass - you should see your data!

## Still Getting Errors?

Check the **terminal** where `npm run dev` is running - it will show the exact error message.

Common issues:
- ❌ `.env.local` file doesn't exist → Create it!
- ❌ MongoDB not running → Start MongoDB service
- ❌ Wrong connection string → Check `.env.local` format
- ❌ MongoDB Atlas IP not whitelisted → Add your IP in Atlas Network Access

## Need More Help?

See `SETUP.md` for detailed instructions.
