import { motion, AnimatePresence } from "framer-motion"
import { subsites } from "@/data/subsites"
import { Card, CardContent } from "@/components/ui/card"

interface SubSiteContentProps {
  activeSubSite: string | null
}

const SubSiteContent = ({ activeSubSite }: SubSiteContentProps) => {
  if (!activeSubSite) return <DefaultContent />

  const sub = subsites.find((s) => s.id === activeSubSite)
  if (!sub) return null

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={activeSubSite}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-7xl px-4 py-8 lg:px-8"
      >
        {/* OVERVIEW SECTION */}
        <section id="overview" className="scroll-mt-32 pb-20 pt-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              {sub.tagline}
            </p>
            <h2 className="mt-2 font-[cooper] text-3xl font-bold text-foreground md:text-4xl">
              What's inside {sub.name}
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sub.features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="p-6">
                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
                      style={{ backgroundColor: `${sub.color}15` }}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="mb-2 font-[cooper] text-base font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ... Previous imports and Overview Section remain the same ... */}

        {/* PROJECTS SECTION */}
        <section
          id="projects"
          className="scroll-mt-32 py-20 border-t border-border/40"
        >
          <div className="mb-10">
            <h2 className="font-[cooper] text-3xl font-bold text-foreground">
              Active Projects
            </h2>
            <p className="mt-2 text-muted-foreground">
              Current conservation initiatives for {sub.name}.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {sub.projects?.map((project, i) => (
              <Card
                key={i}
                className="bg-card hover:border-border transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    <span
                      className="text-xs px-2 py-1 rounded-full font-medium"
                      style={{
                        backgroundColor: `${sub.color}15`,
                        color: sub.color,
                      }}
                    >
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section
          id="gallery"
          className="scroll-mt-32 py-20 border-t border-border/40"
        >
          <div className="mb-10">
            <h2 className="font-[cooper] text-3xl font-bold text-foreground">
              Multimedia Gallery
            </h2>
            <p className="mt-2 text-muted-foreground">
              High-resolution imagery from the field.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sub.gallery?.map((image) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-xl aspect-video bg-muted"
              >
                <img
                  src={image.url}
                  alt={image.caption}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                  <p className="text-white text-sm font-medium">
                    {image.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REPORTS SECTION & CTA */}
        <section
          id="reports"
          className="scroll-mt-32 py-20 border-t border-border/40"
        >
          <div className="mb-10">
            <h2 className="font-[cooper] text-3xl font-bold text-foreground">
              Impact Reports
            </h2>
            <p className="mt-2 text-muted-foreground">
              Data-driven assessments of our outcomes.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 mb-16">
            {sub.reports?.map((report, i) => (
              <a
                key={i}
                href="#"
                className="flex items-center p-4 rounded-xl border border-border/50 bg-card hover:bg-muted/50 transition-colors group"
              >
                <div
                  className="h-10 w-10 rounded-lg flex items-center justify-center mr-4"
                  style={{
                    backgroundColor: `${sub.color}15`,
                    color: sub.color,
                  }}
                >
                  📄
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold group-hover:underline">
                    {report.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {report.date} • {report.size}
                  </p>
                </div>
                <div className="text-muted-foreground">↓</div>
              </a>
            ))}
          </div>

          {/* CTA Section (Stays the same as before) */}
          <div
            className="rounded-2xl p-8 text-center md:p-12"
            style={{
              background: `linear-gradient(135deg, ${sub.color}12, ${sub.color}06)`,
              border: `1px solid ${sub.color}20`,
            }}
          >
            <h3 className="font-[cooper] text-2xl font-bold text-foreground md:text-3xl">
              Ready to dive into {sub.name}?
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              Access the full suite of tools, data, and resources that{" "}
              {sub.name} offers.
            </p>
            <button
              className="mt-6 rounded-full px-8 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
              style={{ backgroundColor: sub.color }}
            >
              Launch {sub.name}
            </button>
          </div>
        </section>

        {/* ... Rest of the component ... */}
      </motion.section>
    </AnimatePresence>
  )
}

const DefaultContent = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
    <div className="mb-12 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
        RESLARC GROUP
      </p>
      <h2 className="mt-2 font-[cooper] text-3xl font-bold text-foreground md:text-4xl">
        The One-Stop-Shop
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
        for GEOINT, GEOSPATIAL, GEOSCIENCES, INFORNATION SECURITY, INFORMATION
        TECHNOLOGY, ENVIRONMENTAL and MANAGEMENT DEVELOPMENT
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {subsites.map((sub, i) => (
        <motion.div
          key={sub.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <Card className="group h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                  style={{ backgroundColor: `${sub.color}15` }}
                >
                  {sub.icon}
                </div>
                <div>
                  <h3 className="font-[cooper] text-base font-semibold text-foreground">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{sub.tagline}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {sub.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {sub.features.slice(0, 3).map((f) => (
                  <span
                    key={f.title}
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: `${sub.color}10`,
                      color: sub.color,
                    }}
                  >
                    {f.title}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>

    {/* Stats */}
    {/* <div className="mt-20 grid grid-cols-2 gap-8 rounded-2xl bg-muted/50 p-8 md:grid-cols-4 md:p-12">
      {[
        { value: "50+", label: "Active Projects" },
        { value: "12K", label: "Data Points" },
        { value: "200+", label: "Researchers" },
        { value: "35", label: "Countries" },
      ].map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="font-[cooper] text-3xl font-bold text-foreground md:text-4xl">
            {stat.value}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </div> */}
  </section>
)

export default SubSiteContent
