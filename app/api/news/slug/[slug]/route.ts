import { NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"

async function getCollection() {
  const client = await clientPromise
  return client.db("reslarc").collection("news")
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params
    console.log(`[API] GET /api/news/slug/${slug}`)
    const collection = await getCollection()

    // First, let's see what articles exist
    const allArticles = await collection.find({}).toArray()
    console.log(`[API] Total articles in DB: ${allArticles.length}`)
    allArticles.forEach((a) => {
      console.log(`[API]   - Article: title="${a.title}", slug="${a.slug}"`)
    })

    const article = await collection.findOne({ slug })

    if (!article) {
      console.error(`[API] Article not found with slug: "${slug}"`)
      return NextResponse.json({ error: "Article not found" }, { status: 404 })
    }

    console.log(`[API] Found article: ${article.title}`)
    return NextResponse.json(article)
  } catch (error) {
    console.error("Error fetching article:", error)
    return NextResponse.json(
      { error: "Failed to fetch article" },
      { status: 500 },
    )
  }
}
