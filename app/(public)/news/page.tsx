"use client"

import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

const newsArticles = [
  {
    title: "RESLARC Expands Operations to West African Region",
    date: "March 15, 2024",
    category: "Expansion",
    excerpt:
      "RESLARC Group announces strategic expansion into key West African markets, strengthening its geospatial intelligence and environmental consulting capabilities across the region.",
    image: "/placeholder.svg",
  },
  {
    title: "New Partnership with Federal Ministry of Environment",
    date: "February 28, 2024",
    category: "Partnership",
    excerpt:
      "A landmark agreement to provide advanced environmental monitoring and assessment services for critical ecological zones across Nigeria.",
    image: "/placeholder.svg",
  },
]

const NewsPage = () => {
    const [formData, setFormData] = useState({
      title: '',
      category: '',
      excerpt: '',
      image: '',
      content: '',
    });
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
  
      const res = await fetch('/api/news', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

    };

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
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {newsArticles.map((article, i) => (
              <article
                key={i}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
              >
                <div className="aspect-video bg-muted" />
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
                    className="mt-4 flex items-center gap-1 text-sm font-medium text-reslarc-gold hover:underline"
                  >
                    Read More <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default NewsPage
