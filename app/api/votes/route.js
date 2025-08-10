// app/api/votes/route.js
import { NextResponse } from 'next/server';
import clientPromise from '../../../lib/mongodb';

// Get current vote counts
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('abhishek-portfolio'); // Fixed: consistent database name
    
    let votes = await db.collection('votes').findOne({ _id: 'global' });
    
    if (!votes) {
      votes = { _id: 'global', love: 0, thumbsUp: 0 };
      await db.collection('votes').insertOne(votes);
    }
    
    return NextResponse.json({
      love: votes.love || 0,
      thumbsUp: votes.thumbsUp || 0
    });
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ 
      error: 'Failed to get votes',
      details: error.message 
    }, { status: 500 });
  }
}

// Update vote counts
export async function POST(request) {
  try {
    const { type, action, userId } = await request.json();
    const client = await clientPromise;
    const db = client.db('abhishek-portfolio'); // Fixed: consistent database name
    
    // Check if user already voted
    const existingVote = await db.collection('user_votes').findOne({ userId });
    
    let updateOperation = {};
    let userVoteOperation = {};
    
    if (action === 'add') {
      if (existingVote) {
        if (existingVote.voteType === type) {
          // User clicking same button - remove vote
          updateOperation[`${type}`] = -1;
          await db.collection('user_votes').deleteOne({ userId });
        } else {
          // User changing vote
          updateOperation[`${existingVote.voteType}`] = -1;
          updateOperation[`${type}`] = 1;
          userVoteOperation = { userId, voteType: type, timestamp: new Date() };
          await db.collection('user_votes').replaceOne({ userId }, userVoteOperation, { upsert: true });
        }
      } else {
        // New vote
        updateOperation[`${type}`] = 1;
        userVoteOperation = { userId, voteType: type, timestamp: new Date() };
        await db.collection('user_votes').insertOne(userVoteOperation);
      }
    }
    
    // Update global counts
    await db.collection('votes').updateOne(
      { _id: 'global' },
      { $inc: updateOperation },
      { upsert: true }
    );
    
    // Get updated counts
    const votes = await db.collection('votes').findOne({ _id: 'global' });
    const userVote = await db.collection('user_votes').findOne({ userId });
    
    return NextResponse.json({
      love: votes.love || 0,
      thumbsUp: votes.thumbsUp || 0,
      userVoted: userVote ? userVote.voteType : null
    });
    
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json({ 
      error: 'Failed to update votes',
      details: error.message 
    }, { status: 500 });
  }
}