"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Download, FileText, Image, Video, ExternalLink } from "lucide-react"

const pressReleases = [
  {
    title: "RESLARC Announces Expansion into Renewable Energy Sector",
    date: "March 2024",
    type: "Press Release",
  },
  {
    title: "Partnership with Nelson Mandela Institution for AUST Development",
    date: "February 2024",
    type: "Press Release",
  },
  {
    title: "Completion of Lagos-Kano Railway EIA Project",
    date: "January 2024",
    type: "Press Release",
  },
  {
    title: "Academy Graduates First Cohort of GEOINT Specialists",
    date: "December 2023",
    type: "Press Release",
  },
]

const brandAssets = [
  { title: "RESLARC Logo Pack", format: "ZIP", size: "4.2 MB", icon: Image },
  {
    title: "Brand Guidelines Document",
    format: "PDF",
    size: "2.8 MB",
    icon: FileText,
  },
  {
    title: "Corporate Presentation Template",
    format: "PPTX",
    size: "12.1 MB",
    icon: FileText,
  },
  {
    title: "Corporate Video – Who We Are",
    format: "MP4",
    size: "85 MB",
    icon: Video,
  },
]

const publications = [
  {
    title: "Annual Report 2023 – Conservation & Impact",
    date: "2023",
    pages: "48 pages",
  },
  { title: "GEOINT Capabilities Brochure", date: "2024", pages: "12 pages" },
  {
    title: "Environmental Services Portfolio",
    date: "2024",
    pages: "24 pages",
  },
  {
    title: "Tiger Centre Research Findings Digest",
    date: "2023",
    pages: "36 pages",
  },
]

const MediaPage = () => {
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
                RESLARC Media Resources
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <main>
        <section className="border-b border-border bg-muted/30 py-8">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
              Access press releases, brand assets, and publications from the
              RESLARC Group.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Press Releases
          </h2>
          <div className="space-y-3">
            {pressReleases.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4 hover:shadow-sm transition-shadow"
              >
                <div>
                  <h3 className="font-medium text-foreground">{item.title}</h3>
                  <span className="text-xs text-muted-foreground">
                    {item.date}
                  </span>
                </div>
                <button className="flex items-center gap-1 text-sm text-reslarc-gold hover:underline">
                  Read <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8 border-t border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Brand Assets
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {brandAssets.map((asset, i) => (
              <div
                key={i}
                className="rounded-xl border border-border bg-card p-6 text-center hover:shadow-md transition-shadow"
              >
                <asset.icon className="h-10 w-10 mx-auto text-reslarc-gold mb-3" />
                <h3 className="font-medium text-foreground text-sm">
                  {asset.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {asset.format} · {asset.size}
                </p>
                <button className="mt-4 flex items-center gap-1 mx-auto text-xs font-medium text-reslarc-gold hover:underline">
                  <Download className="h-3 w-3" /> Download
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8 border-t border-border">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Publications
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {publications.map((pub, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-lg border border-border bg-card p-5"
              >
                <FileText className="h-8 w-8 text-reslarc-gold shrink-0" />
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">{pub.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    {pub.date} · {pub.pages}
                  </p>
                </div>
                <button className="text-xs font-medium text-reslarc-gold hover:underline flex items-center gap-1">
                  <Download className="h-3 w-3" /> PDF
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default MediaPage
