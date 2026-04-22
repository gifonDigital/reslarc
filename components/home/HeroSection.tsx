import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import RESLARC3d from "../../public/logo/3dR.png"
import submark3d from "../../public/logo/submark.png"
import { useState } from "react"
import SubscribeModal from "@/components/modals/SubscribeModal"

const HeroSection = () => {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden bg-reslarc-blue">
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
              <div className="flex items-center flex-col">
                <Image
                  src={submark3d}
                  alt="icon"
                  className="h-auto lg:w-36 md:w-32 w-24"
                />
                <Image
                  src={RESLARC3d}
                  alt="icon"
                  className="h-auto w-[80vw] md:w-[60vw] lg:w-[50vw] mt-4"
                />
              </div>
              <p className="mx-auto max-w-2xl lg:text-lg md:text-base text-sm tracking-widest leading-relaxed bg- text-white/80">
                (Remote Sensing and Land Resources Consultant)
              </p>
              <h1 className="text-lg mt-6 font-bold font-sans leading-tight tracking-wide text-white">
                Innovate. Collaborate. Lead.
              </h1>
              <div className="mt-8 flex items-center font-sans justify-center gap-4 md:flex-row flex-col">
                <Link href="/group" className="cursor-pointer">
                  <Button
                    size="lg"
                    className="rounded-full bg-reslarc-gold px-8 pointer text-white font-semibold shadow-lg hover:bg-yellow-600"
                  >
                    Explore Platform
                  </Button>
                </Link>
                <Button
                  onClick={() => setShowModal(true)}
                  variant="ghost"
                  size="lg"
                  className="group rounded-full border border-white px-6 font-semibold text-white hover:bg-white hover:text-reslarc-blue transition-colors"
                >
                  Join our Newsletter
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <SubscribeModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}

export default HeroSection
