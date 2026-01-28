# Next.js Form with MongoDB

A complete full-stack application built with Next.js (App Router), React, and MongoDB. This project demonstrates how to create a form that saves data to MongoDB and displays it in a responsive grid layout.

## Features

- ✅ Form with name and email fields
- ✅ Next.js API routes for backend operations
- ✅ MongoDB integration with Mongoose
- ✅ Real-time data display after form submission
- ✅ Responsive grid layout with Tailwind CSS
- ✅ Proper error handling and validation
- ✅ Server components by default, client components only where needed

## Project Structure

```
NextPform/
├── app/
│   ├── api/
│   │   ├── submit/
│   │   │   └── route.js      # API route for form submission
│   │   └── users/
│   │       └── route.js      # API route to fetch all users
│   ├── globals.css           # Global styles with Tailwind
│   ├── layout.js             # Root layout component
│   └── page.js               # Main page component
├── components/
│   ├── UserForm.js           # Client component for form
│   └── UserList.js           # Client component for displaying users
├── lib/
│   └── db.js                 # MongoDB connection utility
├── models/
│   └── User.js               # Mongoose User schema
├── package.json
├── next.config.js
├── tailwind.config.js
└── README.md
```

## How It Works

### Frontend Flow

1. **User Form (`components/UserForm.js`)**
   - Client component that handles form state and submission
   - On submit, sends POST request to `/api/submit`
   - Shows success/error messages
   - Triggers refresh of user list after successful submission

2. **User List (`components/UserList.js`)**
   - Client component that fetches and displays users
   - Makes GET request to `/api/users`
   - Displays data in a responsive grid layout
   - Automatically refreshes when `refreshTrigger` changes

3. **Main Page (`app/page.js`)**
   - Client component that orchestrates form and list
   - Manages refresh trigger state
   - Provides the main layout structure

### Backend Flow

1. **API Route: Submit (`app/api/submit/route.js`)**
   - Handles POST requests
   - Validates input data (name and email)
   - Connects to MongoDB using the connection utility
   - Creates a new user document using the User model
   - Returns success or error response

2. **API Route: Users (`app/api/users/route.js`)**
   - Handles GET requests
   - Connects to MongoDB
   - Fetches all users sorted by creation date (newest first)
   - Returns users as JSON

### Database Flow

1. **Connection (`lib/db.js`)**
   - Uses Mongoose to connect to MongoDB
   - Implements connection caching to prevent multiple connections
   - Reads connection string from environment variable

2. **User Model (`models/User.js`)**
   - Defines the User schema with name and email fields
   - Includes validation rules
   - Automatically adds timestamps (createdAt, updatedAt)

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running locally, OR
- MongoDB Atlas account (cloud database)

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up MongoDB

**Option A: Local MongoDB**

1. Make sure MongoDB is running on your local machine (default: `mongodb://localhost:27017`)
2. Create a database (e.g., `nextpform`)

**Option B: MongoDB Atlas (Cloud)**

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Get your connection string

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/nextpform
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nextpform?retryWrites=true&w=majority
```

Replace `username`, `password`, and `cluster` with your actual MongoDB Atlas credentials.

### Step 4: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 5: View Data in MongoDB Compass

1. Open MongoDB Compass
2. Connect using the same connection string from `.env.local`
3. Navigate to the `nextpform` database
4. Open the `users` collection
5. You should see all submitted form data

## Usage

1. Fill out the form with a name and email
2. Click "Submit"
3. The form data is saved to MongoDB
4. The user list below automatically updates to show all saved users
5. View the data in MongoDB Compass to verify it's stored correctly

## Technology Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Tailwind CSS** - Utility-first CSS framework

## Key Features Explained

### Server Components by Default

- The API routes (`app/api/*/route.js`) are server-side only
- The database connection and models run on the server
- Only interactive components (form, list) are client components

### Error Handling

- Form validation on both client and server
- Proper HTTP status codes (400, 409, 500)
- User-friendly error messages
- Duplicate email detection

### Responsive Design

- Mobile-first approach with Tailwind CSS
- Grid layout adapts from 1 column (mobile) to 3 columns (desktop)
- Clean, modern UI with proper spacing and shadows

## Troubleshooting

**Connection Error:**
- Verify MongoDB is running (if using local)
- Check `.env.local` file exists and has correct `MONGODB_URI`
- For Atlas, ensure your IP is whitelisted

**Module Not Found:**
- Run `npm install` again
- Delete `node_modules` and `.next` folders, then reinstall

**Port Already in Use:**
- Change the port: `npm run dev -- -p 3001`

## License

MIT
