import { motion, AnimatePresence } from "framer-motion"
import { subsites } from "@/data/subsites"
import Image from "next/image"
import RESLARC3d from "../../../public/logo/3dR.png"

interface HeroSectionProps {
  activeSubSite: string | null
}

const defaultHero = {
  tagline: "RESLARC - Remote Sensing and Land Resources Consultant",
  title: "GROUP",
  description:
    "RESLARC operates through a network of specialized companies that provide complementary expertise across the geospatial intelligence and technology value chain. Together, these companies form an integrated ecosystem delivering end-to-end geospatial intelligence solutions, environmental intelligence services, technology development, and professional training programs. ",
  color: "rgb(32 96 223 / var(--tw-bg-opacity, 1))",
}

const GroupsHero = ({ activeSubSite }: HeroSectionProps) => {
  const sub = subsites.find((s) => s.id === activeSubSite)

  const tagline = sub ? sub.tagline : defaultHero.tagline
  const title = sub ? sub.name : defaultHero.title
  const description = sub ? sub.description : defaultHero.description

  return (
    <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-reslarc-blue">
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubSite || "default"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0"
          // style={{ background: color }}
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
            <div className="flex items-center flex-row">
              {/* <Image
                src={RESLARC3d}
                alt="icon"
                className="lg:h-10 lg:w-auto h-16 w-40 pr-2"
              /> */}

              <h1 className="font-[cooper] text-4xl font-bold leading-tight tracking-wide text-reslarc-gold md:text-5xl lg:text-6xl">
               RESLARC {title}
              </h1>
            </div>

            <p className="mb-4 text-sm font-semibold capitalize tracking-[0.2em] text-white/70">
              {tagline}
            </p>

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
