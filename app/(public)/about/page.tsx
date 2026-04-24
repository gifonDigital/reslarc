"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import Logo from "../../public/logo/submark.png"

const About = () => {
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
                About RESLARC
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Sypnosis */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center justify-center">
          <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
            Our Story
          </span>
          <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
            Founded in January 1995,{" "}
            <span className="text-reslarc-gold font-[cooper]">RESLARC</span> is
            a pioneering Nigerian organization specializing in Geospatial
            Technologies, Earth Observation, Geospatial Intelligence (GEOINT),
            Environmental Intelligence, and Advanced Spatial Analytics. Over the
            past three decades,{" "}
            <span className="text-reslarc-gold font-[cooper]">RESLARC</span> has
            developed extensive technical expertise in the application of
            geospatial technologies to support national security, environmental
            management, infrastructure development, governance, and strategic
            decision making. <br /> <br />
            From its early beginnings in environmental management and geospatial
            mapping,{" "}
            <span className="text-reslarc-gold font-[cooper]">RESLARC</span> has
            evolved into a leading indigenous GEOINT capability developer in
            West Africa, providing advanced services in:
            <ol className="list-disc list-inside pt-2 space-y-1">
              <li>Geospatial Intelligence (GEOINT)</li>
              <li>Satellite Imagery Analysis</li>
              <li>Aerial Mapping</li>
              <li>Environmental Intelligence</li>
              <li>Geospatial Data Analytics</li>
              <li>Geophysical Sciences</li>
              <li>Spatial Decision Support Systems</li>
            </ol>
            <br />{" "}
            <span className="text-reslarc-gold font-[cooper]">RESLARC</span> has
            played a pioneering role in introducing and institutionalizing
            Geospatial Intelligence within Nigeria’s defence and intelligence
            ecosystem, particularly since 2010. The organization has
            successfully conceptualized, designed, and operationalized GEOINT
            infrastructures and Geospatial Intelligence Data Analysis Centres
            for several strategic national institutions. These infrastructures
            continue to support intelligence operations, surveillance,
            situational awareness, mission planning, and national
            decision-making processes.
            <br />
            <br />
            In addition to operational services,{" "}
            <span className="text-reslarc-gold font-[cooper]">
              RESLARC
            </span>{" "}
            also serves as a major training and capacity development institution
            through the{" "}
            <span className="text-reslarc-gold font-[cooper]">RESLARC</span>{" "}
            Academy, located in Asokoro District, Abuja, where specialized
            professional training programs in Geospatial Intelligence, satellite
            imagery analysis, geospatial technologies, and intelligence
            applications are delivered to professionals from Nigeria’s defence,
            intelligence, and security agencies. <br /> <br /> Today,{" "}
            <span className="text-reslarc-gold font-[cooper]">RESLARC</span> has
            evolved into a diversified group of specialized companies, providing
            a one stop platform for geospatial intelligence solutions,
            environmental intelligence, advanced mapping, cyber intelligence,
            and strategic technology services. <br />
            <Link
              href="/group"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-reslarc-blue hover:underline font-body"
            >
              Learn more about{" "}
              <span className="text-reslarc-gold font-[cooper]">RESLARC</span>{" "}
              GROUP <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="container mx-auto px-4 lg:px-32 py-12 lg:py-16">
          <div className="border-t border-border" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center justify-center">
          <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
            Our Pledge
          </span>
          <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
            <p>
              At{" "}
              <span className="text-reslarc-gold font-[cooper]">RESLARC</span>,
              everyday we go to work, knowing exactly what we need to do and how
              we are changing the way we work. We are creating a professionally
              driven human machine team to deliver GEOINT services AT THE SPEED
              OF NEED.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="container mx-auto px-4 lg:px-32 py-12 lg:py-16">
          <div className="border-t border-border" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center justify-center">
          <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
            Our Vision
          </span>
          <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
            <p>
              To provide human resource expertise and solutions to enable
              organizations meet the objectives of business and operations.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="container mx-auto px-4 lg:px-32 py-12 lg:py-16">
          <div className="border-t border-border" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center justify-center">
          <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
            Our Mission
          </span>
          <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
            <p>
              Our mission is to develop individuals that will harness the
              enormous earth resorces and environmental potentials for
              sustainable growth and make{" "}
              <span className="text-reslarc-gold font-[cooper]">RESLARC</span>{" "}
              the One-Stop-Shop for everything geospatial and environmental
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="container mx-auto px-4 lg:px-32 py-12 lg:py-16">
          <div className="border-t border-border" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center justify-center">
          <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
            FOUNDER’S FORWARD
          </span>
          <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
            {/* <Image src={Logo} alt="icon" className="lg:h-12 lg:w-48 h-16 w-40" /> */}
            <p>
              When I founded{" "}
              <span className="text-reslarc-gold font-[cooper]">RESLARC</span>{" "}
              in 1995, it was with a simple but bold vision: to develop
              indigenous expertise in geospatial sciences and environmental
              intelligence at a time when such capabilities were almost entirely
              dependent on foreign institutions. What started as a modest
              ambition has since grown into a national mission to ensure that
              Nigeria, and Africa as a whole, lead in Geospatial Intelligence
              (GEOINT), Earth Observation technologies, and spatial decision
              support systems.
              <br /> <br />
              Over the past three decades,{" "}
              <span className="text-reslarc-gold font-[cooper]">
                RESLARC
              </span>{" "}
              has transformed Nigeria’s approach to geospatial intelligence,
              pioneering the introduction of GEOINT into our defence and
              intelligence architecture. Through our efforts, geospatial
              intelligence has become recognized as one of the most powerful
              tools for understanding complex environments, guiding operational
              planning, strengthening national security, supporting governance,
              and informing strategic decision-making at the highest levels.
              <br /> <br />
              Our journey has been defined by persistence, innovation, and
              strategic collaboration. By partnering with national institutions,
              we have established operational GEOINT centres across key defence
              and intelligence agencies, including the Nigerian Army
              Intelligence Corps, Defence Intelligence Agency, Nigerian Air
              Force, Defence Space Administration, and the Independent National
              Electoral Commission. These centres have redefined how Nigeria
              collects, analyzes, and applies spatial information, creating
              capabilities that were previously unavailable in the country.
              <br /> <br />
              Since 2009,{" "}
              <span className="text-reslarc-gold font-[cooper]">
                RESLARC
              </span>{" "}
              has led Nigerian officers and professionals to global GEOINT
              platforms, including DGI London and the USGIF GEOINT Symposium.
              These engagements have exposed our personnel to cutting edge
              technologies, international best practices, and operational
              methodologies, ensuring that Nigeria not only keeps pace with
              global developments but becomes a reference point for GEOINT in
              Africa. Hundreds of officers have now returned with skills,
              insights, and networks that strengthen the operational capacity of
              our national security architecture.
              <br /> <br />{" "}
              <span className="text-reslarc-gold font-[cooper]">
                RESLARC
              </span>{" "}
              is more than a technology provider. We are builders of national
              capability, combining infrastructure, systems, human capital, and
              operational expertise to deliver integrated geospatial
              intelligence solutions. Through our{" "}
              <span className="text-reslarc-gold font-[cooper]">RESLARC</span>{" "}
              Academy, we continue to train the next generation of GEOINT
              specialists, ensuring that the country maintains a critical mass
              of indigenous experts capable of addressing national security,
              infrastructure protection, environmental challenges, and strategic
              development planning. <br /> <br />
              Today, geospatial intelligence is no longer optional; it is a
              strategic imperative for Nigeria.{" "}
              <span className="text-reslarc-gold font-[cooper]">
                RESLARC
              </span>’s continued commitment to indigenous innovation, capacity
              development, and technological sovereignty e nsures that the
              country can independently collect, analyze, and operationalize
              spatial data to meet the demands of national security, economic
              growth, and sustainable development. As we look to the future,{" "}
              <span className="text-reslarc-gold font-[cooper]">RESLARC</span>{" "}
              remains steadfast in its mission to expand Nigeria’s and Africa’s
              leadership in GEOINT, to build resilient and technologically
              sovereign national systems, and to ensure that spatial
              intelligence continues to be a decisive tool for national
              decision-making. The journey is ongoing, but the vision remains
              clear: a Nigeria that leads Africa, and Africa that thrives
              through geospatial intelligence. <br /> <br />
              <span className="font-semibold">
                Dr. AA Usman
                <br />
                Founder & Chief Executive Officer
                <br />{" "}
                <span className="text-reslarc-gold font-[cooper]">
                  RESLARC
                </span>{" "}
                Group
              </span>
              <br />
              <Link
                href="https://dr-aausman.net/"
                target="_blank"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-reslarc-blue hover:underline font-body"
              >
                Learn more about our Founder{" "}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="container mx-auto px-4 lg:px-32 py-12 lg:py-16">
          <div className="border-t border-border" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 flex flex-col items-center justify-center">
          <span className="text-lg font-[cooper] text-reslarc-gold font-semibold tracking-[0.2em] uppercase mb-3 block">
            RESLARC CORE VALUES
          </span>
          <div className="text-muted-foreground text-justify font-body leading-relaxed text-base md:text-lg max-w-3xl">
            To develop and deploy advanced geospatial intelligence solutions,
            mapping technologies, environmental intelligence systems, and
            professional capacity development programs that support national
            security, governance, infrastructure development, and economic
            growth in Nigeria and across Africa.
            <ol className="list-disc list-inside pt-2 space-y-3">
              <li>
                <span className="font-semibold">
                  Excellence{"     "}
                  <span className="font-light italic">
                    “Setting the Standard in Geospatial Intelligence”
                  </span>
                </span>
                <br />
                We pursue world-class professionalism, technical mastery, and
                operational precision, ensuring every project meets the highest
                standards.
              </li>
              <li>
                <span className="font-semibold">
                  Integrity{"     "}
                  <span className="font-light italic">
                    “Trust Through Transparency”
                  </span>
                </span>
                <br />
                We act with uncompromising ethics, accountability, and
                transparency, earning the confidence of national institutions
                and partners.
              </li>
              <li>
                <span className="font-semibold">
                  Innovation{"     "}
                  <span className="font-light italic">
                    “Pioneering Tomorrow’s Solutions”
                  </span>
                </span>
                <br />
                We continuously explore advanced technologies and creative
                analytical approaches, pushing the boundaries of GEOINT and
                spatial sciences.
              </li>
              <li>
                <span className="font-semibold">
                  National Service{"      "}
                  <span className="font-light italic">
                    “Serving the Nation, Securing the Future”
                  </span>
                </span>
                <br />
                We dedicate our expertise to strengthening Nigeria’s security,
                governance, and sustainable development, making geospatial
                intelligence a strategic national asset.
              </li>
              <li>
                <span className="font-semibold">
                  Collaboration{"     "}
                  <span className="font-light italic">
                    “Partnerships That Amplify Impact”
                  </span>
                </span>
                <br />
                We cultivate synergistic relationships with government,
                academia, industry, and international organizations to maximize
                GEOINT effectiveness.
              </li>
              <li>
                <span className="font-semibold">
                  Capacity Development{"     "}
                  <span className="font-light italic">
                    “Building Indigenous Expertise”
                  </span>
                </span>
                <br />
                We invest in training, mentorship, and knowledge transfer,
                creating a critical mass of skilled geospatial intelligence
                professionals across Nigeria and Africa.
              </li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
