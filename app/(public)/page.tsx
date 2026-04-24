"use client"

import DefaultContent from "@/components/home/DefaultContent"
import HeroSection from "@/components/home/HeroSection"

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

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="items-center">
            <div>
              <span className="text-2xl font-[cooper] text-reslarc-gold text-center font-semibold tracking-[0.2em] uppercas mb-3 block">
                Our CLIENTS Over the Years
              </span>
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
                    className="flex items-center justify-center mx-6 md:w-60 md:h-40 w-40 h-20 transition-all duration-300"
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
                    className="flex items-center justify-center mx-6 md:w-60 md:h-40 w-40 h-20 transition-all duration-300"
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
      <div className="container bg-reslarc-blue mx-auto py-12 lg:py-16 px-4 lg:px-8 flex flex-col items-center justify-center">
        <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
          Our Pledge
        </span>
        <div className="text-white text-center font-[cooper] leading-10 text-lg md:text-xl max-w-3xl">
          <p>
            At <span className="text-reslarc-gold">RESLARC</span>,
            everyday we go to work, knowing exactly what we need to do and how
            we are changing the way we work. We are creating a professionally
            driven human machine team to deliver <br /> GEOINT services AT THE SPEED OF
            NEED.
          </p>
        </div>
      </div>
      <DefaultContent />
    </div>
  )
}
