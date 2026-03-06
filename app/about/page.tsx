"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

const About = () => {
  return (
    <div>
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-yellow-500">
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
              <h1 className="font-[cooper] text-4xl font-bold leading-tight tracking-wide text-white  md:text-5xl lg:text-6xl">
                About RESLARC
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Sypnosis */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center justify-center">
          <span className="text-lg font-[cooper] text-yellow-500 font-semibold tracking-[0.2em] uppercase mb-3 block">
            Our Story
          </span>
          <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
            <p>
              Founded in 1995, RESLARC emerged from a vision to build Africa’s
              most advanced geospatial intelligence and spatial innovation
              institution. From mapping and remote sensing foundations, RESLARC
              has evolved into a multi subsidiary group delivering high level
              GEOINT, AI powered analytics, environmental intelligence, cyber
              intelligence, and advanced spatial technologies. Today, RESLARC
              stands at the intersection of technology, security, governance,
              and sustainable development.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto px-4 lg:px-8">
        <div className="border-t border-border" />
      </div>

      {/* Article */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div id="#aim" className="items-center">
            <div>
              <span className="text-2xl font-[cooper] text-yellow-500 font-semibold tracking-[0.2em] uppercase mb-3 block">
                Our Vision
              </span>
              <div className="space-y-4 text-muted-foreground font-body text-justify leading-relaxed">
                <p>
                  To become Africa’s foremost centre for geospatial intelligence
                  and advanced spatial innovation, shaping secure, resilient,
                  and data-driven societies.
                </p>
              </div>
            </div>
          </div>

          <div id="objectives"></div>

          <div id="mission" className="items-center pt-20">
            <div>
              <span className="text-2xl font-[cooper] text-yellow-500 font-semibold tracking-[0.2em] uppercase mb-3 block">
                Our Mission
              </span>
              <div className="space-y-4 text-muted-foreground font-body text-justify leading-relaxed">
                <p>
                  To deliver actionable geospatial intelligence, advanced
                  analytics, and spatial technologies that enhance security,
                  governance, economic growth, and environmental sustainability
                  at the SPEED OF NEED.
                </p>
              </div>
            </div>
          </div>

          <div id="vision" className="items-center pt-20">
            <div>
              <span className="text-2xl font-[cooper] text-yellow-500 font-semibold tracking-[0.2em] uppercas mb-3 block">
                Why RESLARC
              </span>
              <div className="space-y-4 text-muted-foreground font-body text-justify leading-relaxed">
                <ol className="list-disc list-inside font-semibold space-y-2">
                  <li>31+ years institutional evolution</li>
                  <li> Multidisciplinary expertise </li>
                  <li> Integrated geospatial & AI capabilities </li>
                  <li> Policy solutions </li>
                  <li> Strong training and capacity building framework </li>
                  <li>
                    Proven leadership in subnational and national GEOINT advocacy
                  </li>
                </ol>
              </div>
            </div>
          </div>

          <div id="core-values"></div>
        </div>
      </section>
    </div>
  )
}

export default About
