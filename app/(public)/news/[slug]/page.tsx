import { Calendar, ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { notFound } from "next/navigation"

// Fetch specific article based on slug
async function getArticle(slug: string) {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")

  try {
    const res = await fetch(`${baseUrl}/api/news/slug/${slug}`, {
      next: { revalidate: 60 }, // Cache for 60s
    })

    if (!res.ok) {
      console.error(
        `[News API] Failed to fetch article: ${res.status} ${res.statusText}`,
      )
      return null
    }

    const article = await res.json()
    console.log(`[News API] Fetched article: "${article.title}"`)

    return article
  } catch (error) {
    console.error("[News API] Fetch error:", error)
    return null
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    notFound()
  }

  return (
    <article className="min-h-screen bg-background pb-24">
      {/* Hero Header */}
      <header className="border-b border-border bg-muted/30 pt-16 pb-8">
        <div className="mx-auto max-w-4xl p-4 lg:px-8">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Newsroom
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <Badge
              variant="default"
              className="bg-reslarc-gold text-white hover:bg-reslarc-gold/90"
            >
              {article.category}
            </Badge>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" /> {article.date}
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl mb-6">
            {article.title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 lg:px-8 mt-12">
        {/* Render HTML safely. Tailwind typography plugin ('prose') is recommended here */}
        <div
          className="prose prose-lg prose-gray max-w-none prose-a:text-reslarc-gold hover:prose-a:text-foreground"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>
    </article>
  )
}
