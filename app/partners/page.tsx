"use client"
import { motion, AnimatePresence } from "framer-motion"

const clients = [
  { name: "Chevron", logo: "/logos/chevron.png", url: "" },
  { name: "SNEPCO", logo: "/logos/shell.png", url: "" },
  { name: "Elf", logo: "/logos/elf.png", url: "" },
  { name: "NNPC", logo: "/logos/nnpc.png", url: "" },
  { name: "NNPCL", logo: "/logos/nnpc2.png", url: "" },
  { name: "FCDA", logo: "/logos/fcds.png", url: "" },
  { name: "Solid Minerals", logo: "/logos/mines1.jpeg", url: "" },
  { name: "Solid Minerals2", logo: "/logos/mines2.jpg", url: "" },
  { name: "ONSA", logo: "/logos/onsa.jpg", url: "" },
  { name: "ONSA2", logo: "/logos/onsa2.webp", url: "" },
  { name: "Secretary", logo: "/logos/osgf.png", url: "" },
  { name: "Environment", logo: "/logos/env.jpg", url: "" },
  { name: "World Bank", logo: "/logos/world-bank.jpg", url: "" },
  { name: "Nelson", logo: "/logos/mandela.png", url: "" },
  { name: "Houses", logo: "/logos/houses.jpg", url: "" },
  { name: "ICRC", logo: "/logos/icrc.jpg", url: "" },
  { name: "DIA", logo: "/logos/dia.png", url: "" },
  { name: "Nigerian Air Force", logo: "/logos/naf.png", url: "" },
  { name: "Nigerian Army", logo: "/logos/na.svg", url: "" },
  { name: "Nigerian Navy", logo: "/logos/nn.svg", url: "" },
  { name: "DSA", logo: "/logos/dsa.webp", url: "" },
  { name: "DSS", logo: "/logos/dss.webp", url: "" },
  { name: "NSCDC", logo: "/logos/nscdc.jpg", url: "" },
  { name: "INEC", logo: "/logos/inec.png", url: "" },
  { name: "Kaduna", logo: "/logos/kaduna.jpg", url: "" },
  { name: "Kano", logo: "/logos/kano.webp", url: "" },
  { name: "Katsina", logo: "/logos/ktsn.png", url: "" },
  { name: "Akwa Ibom", logo: "/logos/akwa.jpg", url: "" },
  { name: "Zamfara", logo: "/logos/zamf.jpg", url: "" },
  { name: "Niger", logo: "/logos/niger.png", url: "" },
]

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
                {/* <ol className="list-disc list-inside font-semibold space-y-2">
                  <li>Chevron Nigeria Limited (CNL)</li>
                  <li>Chevron Petroleum Nigeria Limited (CPNL)</li>
                  <li>Shell Nigeria Exploration and Production Company Limited (SNEPCO)</li>
                  <li>Elf Petroleum Nigeria Limited (EPNL)</li>
                  <li>
                    Nigerian National Petroleum Company (NNPC-now
                    NNPCL)
                  </li>
                  <li>Federal Capital Development Authority</li>
                  <li>Bitumen Project Implementation Committee</li>
                  <li>Federal Ministry of Solid Minerals Development</li>
                  <li>Office of the National Security Adviser (ONSA)</li>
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
                </ol> */}
              </div>
            </div>

            {/* Main Slider Container */}
            <div className="relative flex overflow-x-hidden pause-on-hover border-y border-gray-100 py-8">
              {/* We render the list twice. 
            The animate-scroll moves the entire div to the left. 
        */}
              <div className="flex animate-backscroll whitespace-nowrap">
                {[...clients, ...clients].map((client, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center mx-6 md:w-60 md:h-40 w-40 h-20 grayscale hover:grayscale-0 transition-all duration-300"
                  >
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer"
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="h-16 md:h-32 w-auto object-contain transition-transform hover:scale-110"
                      />
                    </a>
                  </div>
                ))}
              </div>

              {/* Gradient Overlays for a "Fade in/out" look on the edges */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-linear-to-r from-white to-transparent"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-linear-to-l from-white to-transparent"></div>
            </div>

            {/* Main Slider Container */}
            <div className="relative flex overflow-x-hidden pause-on-hover border-y border-gray-100 py-8">
              {/* We render the list twice. 
            The animate-scroll moves the entire div to the left. 
        */}
              <div className="flex animate-scroll whitespace-nowrap">
                {[...clients, ...clients].map((client, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center mx-6 md:w-60 md:h-40 w-40 h-20 grayscale hover:grayscale-0 transition-all duration-300"
                  >
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer"
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="h-16 md:h-32 w-auto object-contain transition-transform hover:scale-110"
                      />
                    </a>
                  </div>
                ))}
              </div>

              {/* Gradient Overlays for a "Fade in/out" look on the edges */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-linear-to-r from-white to-transparent"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-linear-to-l from-white to-transparent"></div>
            </div>


          </div>
        </div>
      </section>
    </div>
  )
}

export default PartnersPage
