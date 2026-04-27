"use client"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
  ArrowRight,
  Map,
  Satellite,
  SatelliteDish,
  BrickWallShieldIcon,
  DatabaseZap,
  School2,
} from "lucide-react"
import { useState } from "react"
import InquiryModal from "@/components/modals/ServiceModal"

const sectors = [
  {
    icon: Satellite,
    title: "Geospatial Intelligence (GEOINT)",
    points: [
      "Satellite imagery exploitation and analysis",
      "Intelligence mapping and visualization",
      "Situational awareness systems",
      "Data fusion and intelligence analysis",
      "Operational geospatial decision support",
    ],
    link: "/infrastructure-support/energy-power",
  },
  {
    icon: SatelliteDish,
    title: "Earth Observation & Remote Sensing",
    points: [
      "Satellite data acquisition and processing",
      "Environmental monitoring",
      "Land use and land cover analysis",
      "Disaster monitoring and response",
    ],
    link: "/infrastructure-support/dams-waterways",
  },
  {
    icon: DatabaseZap,
    title: "Aerial Mapping & Spatial Data Acquisition",
    points: [
      "Aerial surveys and mapping",
      "Topographic mapping",
      "Digital elevation modeling",
      "Geospatial database development",
    ],
    link: "/infrastructure-support/transportation-systems",
  },
  {
    icon: Map,
    title: "Environmental Intelligence",
    points: [
      "Environmental impact assessment",
      "Ecological monitoring",
      "Climate and natural resource analysis",
      "Environmental policy support",
    ],
    link: "/infrastructure-support/communications-it",
  },
  {
    icon: BrickWallShieldIcon,
    title: "Geospatial Data Analytics",
    points: [
      "Big data spatial analytics",
      "Artificial intelligence applications in geospatial analysis",
      "Predictive modelling and spatial forecasting",
    ],
    link: "/infrastructure-support/defense-industrial-base",
  },
  {
    icon: School2,
    title: "Training & Certification",
    points: [
      "Professional training programs",
      "Intelligence analysis training",
      "Remote sensing training",
      "Geospatial systems development training",
    ],
    link: "/infrastructure-support/healthcare-public-health",
  },
]

const ServicesPage = () => {
  const [showModal, setShowModal] = useState(false)
  const [activeService, setActiveService] = useState("")

  // Handler to open modal with specific service context
  const handleOpenInquiry = (serviceTitle: string) => {
    setActiveService(serviceTitle)
    setShowModal(true)
  }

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
                RESLARC Services
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Sectors Grid */}
      <div className="container mx-auto px-4 lg:px-8 pt-12 flex flex-col items-center justify-center">
        <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
          RESLARC's STRATEGIC CAPABILITIES
        </span>
        <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
          <p>
            RESLARC provides a comprehensive range of capabilities across the
            geospatial intelligence and spatial technologies spectrum.
          </p>
        </div>
      </div>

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
                  className="w-8 h-8 text-reslarc-blue mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="font-[cooper] text-lg font-semibold text-foreground mb-3">
                  {sector.title}
                </h3>
                <ul className="space-y-2 mb-6 flex-1">
                  {sector.points.map((point, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted-foreground font-body leading-relaxed flex gap-2"
                    >
                      <span className="text-primary mt-1 shrink-0">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {sector.link && (
                  <button
                    onClick={() => handleOpenInquiry(sector.title)}
                    className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary hover:text-reslarc-gold transition-colors font-body group-hover:underline"
                  >
                    Contact Us <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <InquiryModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        selectedService={activeService}
      />
    </div>
  )
}

export default ServicesPage
