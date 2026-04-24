"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Images } from "lucide-react"
import { galleryAlbums } from "@/data/galleryData"

const categories = [
  "All",
  "Field Work",
  "GEOINT Centres",
  "Events",
  "Certifications",
  "Training",
  "Facility",
]

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered =
    activeCategory === "All"
      ? galleryAlbums
      : galleryAlbums.filter((item) => item.category === activeCategory)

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
                  RESLARC Gallery
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
        <main>
          <section className="border-b border-border bg-muted/30 py-8">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
              <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
                A visual journey through RESLARC's projects, facilities, and
                events across Nigeria and beyond.
              </p>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
                    activeCategory === cat
                      ? "bg-reslarc-gold text-primary-foreground border-reslarc-gold"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <Link
                  key={item.slug}
                  href={`/gallery/${item.slug}`}
                  className="group overflow-hidden rounded-xl border border-border bg-card hover:shadow-lg transition-shadow block"
                >
                  <div className="aspect-4/3 bg-muted flex items-center justify-center relative">
                    <img
                    src={item.photos[0].src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 group-hover:bg-foreground/10 transition-colors">
                      <Images className="h-6 w-6 text-foreground opacity-0 group-hover:opacity-70 transition-opacity" />
                    </div>
                  </div>
                  <div className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {item.category}
                    </Badge>
                    <h3 className="font-semibold text-foreground text-sm group-hover:text-reslarc-gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.description}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-reslarc-gold">
                      <Images className="h-3 w-3" /> {item.photos.length} photos
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
    )
  }

export default Gallery
