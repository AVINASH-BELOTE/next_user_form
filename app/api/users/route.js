import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function GET() {
  try {
    await dbConnect();

    const users = await User.find({})
      .sort({ createdAt: -1 }) // Sort by newest first
      .lean(); // Convert to plain JavaScript objects

    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    console.error('Error fetching users:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Failed to fetch users. Please try again.';
    
    if (error.message?.includes('MONGODB_URI')) {
      errorMessage = 'MongoDB connection string not configured. Please create .env.local file with MONGODB_URI.';
    } else if (error.message?.includes('connect')) {
      errorMessage = 'Cannot connect to MongoDB. Please ensure MongoDB is running and MONGODB_URI is correct.';
    }
    
    return NextResponse.json(
      { error: errorMessage, details: process.env.NODE_ENV === 'development' ? error.message : undefined },
      { status: 500 }
    );
  }
}
