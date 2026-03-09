"use client"
import { motion, AnimatePresence } from "framer-motion"

const PartnersPage = () => {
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
                RESLARC Partnership
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div id="vision" className="items-center">
            <div>
              <span className="text-2xl font-[cooper] text-yellow-500 font-semibold tracking-[0.2em] uppercas mb-3 block">
                Strategic Partnership
              </span>
              <div className="space-y-4 text-muted-foreground font-body text-justify leading-relaxed">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-mauve-500">
                  RESLARC collaborates with:
                </p>
                <ol className="list-disc list-inside font-semibold space-y-2">
                  <li>Government ministries and agencies </li>
                  <li>Security institutions </li>
                  <li>International geospatial forums </li>
                  <li>Academic institutions </li>
                  <li>Development partners </li>
                  <li>Private satellite data providers </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PartnersPage
