import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import clientPromise from '@/lib/mongodb';
import slugify from 'slugify';

const uri = process.env.MONGODB_URI!;
const client = new MongoClient(uri);

async function getCollection() {
  await client.connect();
  const db = client.db('reslarc'); // Your DB name
  return db.collection('news');
}

export async function GET() {
  try {
    const collection = await getCollection();
    const news = await collection.find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json(news);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const collection = await getCollection();

    const slug = slugify(body.title, { lower: true, strict: true });
    const date = new Intl.DateTimeFormat('en-US', { 
      month: 'long', day: 'numeric', year: 'numeric' 
    }).format(new Date());

    const newArticle = {
      ...body,
      slug,
      date,
      createdAt: new Date(),
    };

    await collection.insertOne(newArticle);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save to MongoDB' }, { status: 500 });
  }
}