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
        const res = await fetch("/api/news", {
          method: "GET",
          cache: "no-store", // Ensure we get fresh data
        })
        if (res.ok) {
          const data = await res.json()
          setArticles(data)
        }
      } catch (error) {
        console.error("Failed to load news:", error)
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
              <p className="col-span-full text-center py-10 text-muted-foreground">
                  No news articles found. Check back later.
                </p>
        </section>
      </main>
    </div>
  )
}

export default NewsPage
