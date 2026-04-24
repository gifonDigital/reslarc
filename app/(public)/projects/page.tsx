"use client"
import { projects } from "@/data/projects"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, MapPin, Calendar, Building2, Search } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const ProjectsPage = () => {
  const [search, setSearch] = useState("")

  const filtered = projects.filter((p) => {
    const q = search.toLowerCase()
    return (
      p.title.toLowerCase().includes(q) ||
      p.client?.toLowerCase().includes(q) ||
      p.location?.toLowerCase().includes(q) ||
      p.date?.toLowerCase().includes(q)
    )
  })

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
                RESLARC Projects
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="border-b border-border bg-muted/30 px-4 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mt-3 max-w-2xl text-muted-foreground">
            A comprehensive record of RESLARC's field projects, environmental
            assessments, and mapping spanning over three decades.
          </p>
          <div className="relative mt-6 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search projects by name, client, location and date..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Showing {filtered.length} of {projects.length} projects
          </p>
        </div>
      </section>

      <section className="px-4 py-10 lg:px-8">
        <div className="mx-auto max-w-7xl font-sans grid md:grid-cols-2 lg:grid-cols-2 gap-6 space-y-4">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="group rounded-lg border border-border bg-card p-5 transition-colors"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-reslarc-gold/10 text-[1rem] font-bold text-reslarc-gold">
                  {project.id}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-relaxed text-foreground">
                    {project.title}
                  </p>
                  <div className="mt-2.5 flex flex-wrap flex-col gap-2">
                    {project.client && (
                      <Badge variant="secondary" className="gap-1 font-normal">
                        <Building2 className="h-3 w-3" />
                        {project.client}
                      </Badge>
                    )}
                    {project.date && (
                      <Badge variant="outline" className="gap-1 font-normal">
                        <Calendar className="h-3 w-3" />
                        {project.date}
                      </Badge>
                    )}
                    {project.location && (
                      <Badge variant="outline" className="gap-1 font-normal">
                        <MapPin className="h-3 w-3" />
                        {project.location}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GEOINT Section */}
      <section className="border-t border-border font-sans bg-muted/20 px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <Badge className="mb-3 font-['cooper'] bg-reslarc-gold/10 text-reslarc-gold hover:bg-reslarc-gold/20">
              RESLARC GROUP
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight uppercase text-foreground sm:text-3xl">
              Geospatial Intelligence (GEOINT) Projects & Centres
            </h2>
            <p className="mt-2 text-muted-foreground italic uppercase">
              (Contracting & Consulting)
            </p>
          </div>

          {/* 1. GEOINT Centres */}
          <div className="mb-10 rounded-lg border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Conceptualized, Designed and Built the Following GEOINT Centres
            </h3>
            <div className="mx-auto max-w-7xl font-sans grid md:grid-cols-2 lg:grid-cols-2 gap-6 space-y-4">
              {[
                "Defence Intelligence Agency",
                "Nigeria Army Intelligence Corps",
                "Nigerian Airforce",
                "Defence Space Administration",
                "Independent National Electoral Commission",
              ].map((item, i) => (
                <div
                  key={i}
                  className="group rounded-lg border border-border bg-card p-5 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium leading-relaxed text-foreground">
                        {item}
                      </p>
                      <div className="mt-2.5 flex flex-wrap flex-col gap-2">
                        <Badge variant="outline" className="gap-1 font-normal">
                          <Calendar className="h-3 w-3" />
                          January 1995
                        </Badge>

                        <Badge variant="outline" className="gap-1 font-normal">
                          <MapPin className="h-3 w-3" />
                          Abuja.
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Training */}
          <div className="mb-10 rounded-lg border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Trained and Mentored Officers and Men from the Following
              Agencies in GEOINT
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 pl-4">
              {[
                "Office of The National Security Adviser",
                "Defence Head Quarters",
                "Nigerian Army",
                "Nigerian Army Intelligence Corps",
                "Nigerian Navy",
                "Nigerian Air Force",
                "Defence Intelligence Agency",
                "Defence Space Administration",
                "Nigeria Intelligence Agency",
                "Department of State Security Services",
                "Nigerian Security and Civil Defence Corps",
                "Nigerian Customs Service",
                "Nigeria Police Force",
                "Independent National Electoral Commission",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-muted-foreground py-1"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-reslarc-gold/10 text-xs font-bold text-reslarc-gold">
                    {i + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* 3. International Excursions */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Led Officers and Men to Annual GEOINT International Excursions
              (DGI London & USA GEOINT)
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 pl-4">
              {[
                "Office of The National Security Adviser",
                "Defence Head Quarters",
                "Nigerian Army",
                "Nigerian Army Intelligence Corps",
                "Nigerian Navy",
                "Nigerian Air Force",
                "Defence Intelligence Agency",
                "Nigeria Intelligence Agency",
                "Department of State Security Services",
                "Defence Space Administration",
                "Nigerian National Petroleum Corporation",
                "Lagos State Government",
                "Akwa Ibom State Government",
                "Kano State Government",
                "Zamfara State Government",
                "Niger State Government",
                "Katsina State Government",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-muted-foreground py-1"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-reslarc-gold/10 text-xs font-bold text-reslarc-gold">
                    {i + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
