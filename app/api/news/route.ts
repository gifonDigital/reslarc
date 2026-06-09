import { NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import slugify from "slugify"

async function getCollection() {
  const client = await clientPromise
  return client.db("reslarc").collection("news")
}

export async function GET() {
  try {
    console.log("[API] Starting GET /api/news")
    const collection = await getCollection()
    console.log("[API] MongoDB collection obtained")
    const news = await collection.find({}).sort({ createdAt: -1 }).toArray()
    console.log(`[API] Successfully fetched ${news.length} articles`)
    return NextResponse.json(news)
  } catch (error) {
    console.error("[API] Error in GET /api/news:", error)
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const collection = await getCollection()

    const slug = slugify(body.title, { lower: true, strict: true })
    const date = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date())

    await collection.insertOne({ ...body, slug, date, createdAt: new Date() })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save to MongoDB" },
      { status: 500 },
    )
  }
}
