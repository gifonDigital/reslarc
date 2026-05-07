"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { galleryAlbums } from "@/data/galleryData"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, MapPin, Images, X } from "lucide-react"
import { useState } from "react"

const GalleryAlbum = () => {
    const params = useParams()
  const slug = params
    ? Array.isArray(params.slug)
      ? params.slug[0]
      : params.slug
    : null // fixes the const error
  // const { slug } = useParams()
  const album = galleryAlbums.find((a) => a.slug === slug)
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  if (!album) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex flex-col items-center justify-center py-32">
          <h1 className="text-2xl font-bold text-foreground">Album not found</h1>
          <Link href="/gallery" className="mt-4 text-sm text-primary hover:underline flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" /> Back to Gallery
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main>
        {/* Header */}
        <section className="border-b border-border bg-muted/30 py-12">
          <div className="mx-auto max-w-7xl pt-8 px-4 lg:px-8">
            <Link href="/gallery" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
              <ArrowLeft className="h-4 w-4" /> Back to Gallery
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <Badge variant="secondary">{album.category}</Badge>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" /> {album.date}
              </span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {album.location}
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{album.title}</h1>
            <p className="mt-3 text-muted-foreground max-w-2xl">{album.description}</p>
            <div className="mt-3 flex items-center gap-1 text-sm text-muted-foreground">
              <Images className="h-4 w-4" /> {album.photos.length} photos
            </div>
          </div>
        </section>

        {/* Photo Grid */}
        <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {album.photos.map((photo, i) => (
              <button
                key={i}
                onClick={() => setSelectedPhoto(i)}
                className="group overflow-hidden rounded-xl border border-border bg-card text-left hover:shadow-lg transition-shadow"
              >
                <div className="aspect-4/3 bg-reslarc-gold flex items-center justify-center">
                    <img
                    src={photo.src}
                    alt={album.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          
          <div
            className="relative mx-4 max-w-4xl w-full rounded-xl border border-border bg-card overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
                        <div className="absolute top-3 right-3">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="rounded-full bg-reslarc-gold p-2 text-foreground hover:bg-reslarc-gold/70 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="absolute inset-y-0 left-0 flex items-center">
              <button
                onClick={() => setSelectedPhoto(selectedPhoto > 0 ? selectedPhoto - 1 : album.photos.length - 1)}
                className="ml-2 rounded-full bg-reslarc-gold p-2 text-foreground hover:bg-reslarc-gold/20 transition-colors"
              >
                ‹
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center">
              <button
                onClick={() => setSelectedPhoto(selectedPhoto < album.photos.length - 1 ? selectedPhoto + 1 : 0)}
                className="mr-2 rounded-full bg-reslarc-gold p-2 text-foreground hover:bg-reslarc-gold/20 transition-colors"
              >
                ›
              </button>
            </div>
            <div className="aspect-video bg-reslarc-gold/40 flex items-center justify-center">
              <img
                    src={album.photos[selectedPhoto].src}
                    alt={album.title}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
            </div>
            <div className="p-4 flex items-center justify-between">
              {/* <p className="text-sm text-foreground">{album.photos[selectedPhoto].caption}</p> */}
              <span className="text-xs text-muted-foreground">{selectedPhoto + 1} / {album.photos.length}</span>
            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default GalleryAlbum