"use client"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
  Shield,
  HardHat,
  ArrowRight,
  Map,
  Waves,
  Satellite,
  SatelliteDish,
  CloudLightning,
} from "lucide-react"

const sectors = [
  {
    icon: Satellite,
    title: "Satellite Imagery Analysis",
    points: ["High-resolution imagery interpretation and change detection"],
    link: "/infrastructure-support/energy-power",
  },
  {
    icon: SatelliteDish,
    title: "Remote Sensing & GIS",
    points: ["Spatial data acquisition, processing, and advanced analytics."],
    link: "/infrastructure-support/dams-waterways",
  },
  {
    icon: Shield,
    title: "Security & Defence Intelligence Support",
    points: ["Threat mapping, terrain analysis, operational support mapping."],
    link: "/infrastructure-support/transportation-systems",
  },
  {
    icon: HardHat,
    title: "Mining & Resource Intelligence",
    points: [
      "Illegal mining detection, resource mapping, environmental impact analysis.",
    ],
    link: "/infrastructure-support/communications-it",
  },
  {
    icon: Map,
    title: "Land Administration Reform",
    points: ["Digital cadastral mapping and GIS based revenue systems."],
    link: "/infrastructure-support/defense-industrial-base",
  },
  {
    icon: Waves,
    title: "Disaster Risk Reduction",
    points: ["Flood modeling, early warning systems, damage assessment."],
    link: "/infrastructure-support/healthcare-public-health",
  },
  {
    icon: CloudLightning,
    title: "Infrastructure Asset Monitoring",
    points: ["Pipeline, power grid, road, and bridge monitoring systems.s"],
    link: "/infrastructure-support/emergency-services",
  },
]

const ServicesPage = () => {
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
                RESLARC Services
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <div className="">
        {/* Sectors Grid */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {sectors.map((sector) => (
                <div
                  key={sector.title}
                  className="group p-6 border border-border rounded-4xl hover:border-primary/30 transition-colors flex flex-col"
                >
                  <sector.icon
                    className="w-8 h-8 text-yellow-500 mb-4"
                    strokeWidth={1.5}
                  />
                  <h2 className="font-[cooper] text-xl font-semibold text-foreground mb-3">
                    {sector.title}
                  </h2>
                  <h3 className="mb-6 text-base text-muted-foreground font-body leading-relaxed flex gap-2">
                    {sector.points}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ServicesPage
