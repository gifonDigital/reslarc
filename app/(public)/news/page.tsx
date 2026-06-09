"use client"

import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Calendar, ArrowRight, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"

// 1. Define an Interface for your News Article
interface NewsArticle {
  _id?: string
  title: string
  date: string
  category: string
  excerpt: string
  slug: string
  image?: string
}

const NewsPage = () => {
  // 2. Set up state for the articles and loading status
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // 3. Fetch data on component mount
  useEffect(() => {
    const fetchNews = async () => {
      try {
        console.log("[News] Starting fetch from /api/news")
        const res = await fetch("/api/news", {
          method: "GET",
          cache: "no-store", // Ensure we get fresh data
        })

        console.log(`[News] API response status: ${res.status}`)

        if (res.ok) {
          try {
            const data = await res.json()
            console.log(
              `[News] Successfully parsed JSON. Article count: ${data.length}`,
            )
            console.log(`[News] Articles:`, data)
            setArticles(Array.isArray(data) ? data : [])
          } catch (parseError) {
            console.error("[News] Failed to parse JSON response:", parseError)
            setArticles([])
          }
        } else {
          console.error(`[News] API returned error status: ${res.status}`)
          try {
            const errorData = await res.text()
            console.error(`[News] Error response body:`, errorData)
          } catch (e) {
            console.error("[News] Could not read error response body")
          }
          setArticles([])
        }
      } catch (error) {
        console.error("[News] Network or other error during fetch:", error)
        setArticles([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchNews()
  }, [])

  return (
    <div>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-reslarc-blue">
        {/* Background */}
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          />
        </AnimatePresence>

        <div className="relative max-w-4xl px-4 pb-32 md:ml-20 ml-0 pt-20 lg:px-8 lg:pb-40 lg:pt-28">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-3xl"
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
                RESLARC - Remote Sensing and Land Resources Consultant
              </p>
              <h1 className="font-[cooper] text-4xl font-bold leading-tight tracking-wide text-reslarc-gold  md:text-5xl lg:text-6xl">
                RESLARC News
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <main>
        <section className="border-b border-border bg-muted/30 py-8">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
              Stay updated with the latest developments, announcements, and
              stories from across the RESLARC Group.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/events">
                <Badge
                  variant="outline"
                  className="cursor-pointer px-4 py-1.5 text-sm hover:bg-reslarc-gold hover:text-primary-foreground transition-colors"
                >
                  Events
                </Badge>
              </Link>
              <Link href="/media-resources">
                <Badge
                  variant="outline"
                  className="cursor-pointer px-4 py-1.5 text-sm hover:bg-reslarc-gold hover:text-primary-foreground transition-colors"
                >
                  Media Resources
                </Badge>
              </Link>
              <Link href="/gallery">
                <Badge
                  variant="outline"
                  className="cursor-pointer px-4 py-1.5 text-sm hover:bg-reslarc-gold hover:text-primary-foreground transition-colors"
                >
                  Gallery
                </Badge>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          {/* 4. Handle Loading State */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin mb-4" />
              <p className="font-medium">Loading the latest updates...</p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* 5. Map through the fetched articles */}
              {articles.length > 0 ? (
                articles.map((article) => (
                  <article
                    key={article._id}
                    className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary">{article.category}</Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" /> {article.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-reslarc-gold transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                      <Link
                        href={`/news/${article.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-reslarc-gold hover:underline"
                      >
                        Read More <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </article>
                ))
              ) : (
                <p className="col-span-full text-center py-10 text-muted-foreground">
                  No news articles found. Check back later.
                </p>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default NewsPage
