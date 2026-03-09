import { motion, AnimatePresence } from "framer-motion"
import { subsites } from "@/data/subsites"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

interface HeroSectionProps {
  activeSubSite: string | null
}

const defaultHero = {
  tagline: "RESLARC - Remote Sensing and Land Resources Consultant",
  title: "RESLARC GROUP",
  description:
    "RESLARC Group Nigeria is a conglomerate of companies specializing in Geospatial, Geosciences, Information Technology Management, Environmental and Human Capacity Building.",
  // gradient:
  //   "linear-gradient(135deg, hsl(160 70% 36% / 0.85), hsl(220 75% 50% / 0.7))",
  color: "rgb(234 179 8 / var(--tw-bg-opacity, 1))",
}

const GroupsHero = ({ activeSubSite }: HeroSectionProps) => {
  const sub = subsites.find((s) => s.id === activeSubSite)

  const tagline = sub
    ? `RESLARC ${sub.name.toUpperCase()}`
    : defaultHero.tagline
  const title = sub ? sub.name : defaultHero.title
  const description = sub ? sub.description : defaultHero.description
  // const gradient = sub ? sub.heroGradient : defaultHero.gradient
  const color = sub ? sub.color : defaultHero.color

  return (
    <section className="relative min-h-[50vh] flex items-center overflow-hidden">
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubSite || "default"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0"
          style={{ background: color }}
        />
      </AnimatePresence>

      <div className="relative max-w-4xl px-4 pb-32 md:ml-20 ml-0 pt-20 lg:px-8 lg:pb-40 lg:pt-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubSite || "default"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-3xl"
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              {tagline}
            </p>
            <h1 className="font-[cooper] text-4xl font-bold leading-tight tracking-wide text-white md:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mx-auto mt-6 text-lg leading-relaxed text-white/80">
              {description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default GroupsHero
