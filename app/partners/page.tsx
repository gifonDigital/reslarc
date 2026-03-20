"use client"
import { motion, AnimatePresence } from "framer-motion"

const PartnersPage = () => {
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
              <span className="text-2xl font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercas mb-3 block">
                Our CLIENTS Over the Years
              </span>
              <div className="space-y-4 text-muted-foreground font-body text-justify leading-relaxed">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-mauve-500">
                  RESLARC has collaborated with several national institutions
                  and organizations including:
                </p>
                <ol className="list-disc list-inside font-semibold space-y-2">
                  <li>Chevron Nigeria Limited (CNL)</li>
                  <li>Chevron Petroleum Nigeria Limited (CPNL)</li>
                  <li>Shell Nigeria Exploration and Production Company Limited (SNEPCO)</li>
                  <li>Elf Petroleum Nigeria Limited (EPNL)</li>
                  <li>
                    Nigerian National Petroleum Company (NNPC-now
                    NNPcl)
                  </li>
                  <li>Federal Capital Development Authority</li>
                  <li>Bitumen Project Implementation Committee</li>
                  <li>Federal Ministry of Solid Minerals Development</li>
                  <li>Office of the National Security Adviser (ONSAty</li>
                  <li>
                    Office of The Secretary to the Federal Government of Nigeria
                  </li>
                  <li>Federal Ministry of Environment</li>
                  <li>The World Bank</li>
                  <li>Nelson Mandela Institution </li>
                  <li>Houses for Africa</li>
                  <li>
                    Infrastructure Concession and Regulatory Commission (ICRC)
                  </li>
                  <li>Defence Intelligence Agency (DIA)</li>
                  <li>Nigerian Army</li>
                  <li>Nigerian Navy</li>
                  <li>Nigerian Air Force</li>
                  <li>Defence Space Administration (DSA)</li>
                  <li>Department of State Services (DSS)</li>
                  <li>Nigeria Security and Civil Defence Corps (NSCDC)</li>
                  <li>Independent National Electoral Commission (INEC)</li>
                  <li>Kaduna State Government</li>
                  <li>Kano State Government</li>
                  <li>Katsina State Government</li>
                  <li>Akwa Ibom State Government</li>
                  <li>Zamfara State Government</li>
                  <li>Niger State Government</li>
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
