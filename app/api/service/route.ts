import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb'; // Ensure this exists from our previous setup

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, organization, service, message } = body;

    // Basic validation
    if (!name || !email || !service) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('reslarc');

    const newInquiry = {
      name,
      email,
      organization,
      service,
      message,
      status: 'Unread',
      createdAt: new Date(),
    };

    await db.collection('inquiries').insertOne(newInquiry);

    return NextResponse.json({ success: true, message: 'Inquiry received' }, { status: 201 });
  } catch (error) {
    console.error('Inquiry Submission Error:', error);
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 });
  }
}