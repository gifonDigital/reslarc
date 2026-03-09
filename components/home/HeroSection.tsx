import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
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

      <div className="relative mx-auto max-w-4xl text-center px-4 pb-32 pt-20 lg:px-8 lg:pb-40 lg:pt-28">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="mb-4 text-sm font-semibold italic tracking-[0.2em] text-blue-800">
              .....Pioneering Nigeria GEOINT Gateway
            </p>
            <h1 className="font-[cooper] text-4xl font-bold leading-tight tracking-wide text-yellow-500 md:text-5xl lg:text-6xl">
              Innovate. Collaborate. Lead
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed bg- text-yellow-500/80">
              RESLARC is Nigeria's Geospatial Warehouse, Pioneering Nigeria GEOINT.
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <Button
                size="lg"
                className="rounded-full bg-yellow-500 px-8 text-white font-semibold shadow-lg hover:bg-yellow-600"
              >
                Explore Platform
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="group rounded-full border border-yellow-500 px-6 font-semibold text-yellow-500 hover:bg-yellow-500/40 hover:text-yellow-600"
              >
                Learn More
                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

export default HeroSection
