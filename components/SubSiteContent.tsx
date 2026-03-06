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
        className="mx-auto max-w-7xl px-4 py-16 lg:px-8"
      >
        {/* Features Grid */}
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

        {/* CTA Section */}
        <div
          className="mt-16 rounded-2xl p-8 text-center md:p-12"
          style={{
            background: `linear-gradient(135deg, ${sub.color}12, ${sub.color}06)`,
            border: `1px solid ${sub.color}20`,
          }}
        >
          <h3 className="font-[cooper] text-2xl font-bold text-foreground md:text-3xl">
            Ready to dive into {sub.name}?
          </h3>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Access the full suite of tools, data, and resources that {sub.name}{" "}
            offers.
          </p>
          <button
            className="mt-6 rounded-full px-8 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
            style={{ backgroundColor: sub.color }}
          >
            Launch {sub.name}
          </button>
        </div>
      </motion.section>
    </AnimatePresence>
  )
}

const DefaultContent = () => (
  <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
    <div className="mb-12 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
        Our Ecosystem
      </p>
      <h2 className="mt-2 font-[cooper] text-3xl font-bold text-foreground md:text-4xl">
        Five platforms. One mission.
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
        Each platform within RESLARC is purpose-built to serve a critical
        function in our research and conservation ecosystem.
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
    <div className="mt-20 grid grid-cols-2 gap-8 rounded-2xl bg-muted/50 p-8 md:grid-cols-4 md:p-12">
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
    </div>
  </section>
)

export default SubSiteContent
