import { motion, AnimatePresence } from "framer-motion"
import { subsites, SubSite } from "@/data/subsites"
import { Card, CardContent } from "@/components/ui/card"

interface SubSiteContentProps {
  activeSubSite: string | null
  activeTab: number
}

const SubSiteContent = ({ activeSubSite, activeTab }: SubSiteContentProps) => {
  if (!activeSubSite) return <DefaultContent />

  const sub = subsites.find((s) => s.id === activeSubSite)
  if (!sub) return null

  const tabName = sub.navLinks[activeTab] || sub.navLinks[0]

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={`${activeSubSite}-${tabName}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-7xl px-4 py-16 lg:px-8"
      >
        {renderTabContent(sub, tabName)}
      </motion.section>
    </AnimatePresence>
  )
}

/* ─── Tab content renderer ─── */
function renderTabContent(sub: SubSite, tabName: string) {
  const contentMap: Record<string, Record<string, () => React.ReactNode>> = {
    "tiger-centre": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    academy: {
      Overview: () => <OverviewTab sub={sub} />,
      Gallery: () => <AcademyGallery sub={sub} />,
    },
    "cast-mp": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    "data-lab": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    "bio-eco": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    "cyber-int": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    "speed-technologies": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    "global-trade": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    energy: {
      Overview: () => <OverviewTab sub={sub} />,
    },
  }

  const renderer = contentMap[sub.id]?.[tabName]
  return renderer ? renderer() : <OverviewTab sub={sub} />
}

/* ─── Shared Overview Tab ─── */
function OverviewTab({ sub }: { sub: SubSite }) {
  return (
    <>
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
          {sub.tagline}
        </p>
        <h2 className="mt-2 font-['cooper'] text-3xl font-bold text-foreground md:text-4xl">
          What's inside {sub.name}
        </h2>
        <p className="mt-4 max-w-2xl font-sans text-muted-foreground">
          {sub.description}
        </p>
      </div>
      {/* <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {sub.features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="group h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <h3 className="mb-2 font-['cooper'] text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed font-sans text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div> */}
      {/* <CtaBlock sub={sub} /> */}
    </>
  )
}

/* ─── CTA Block ─── */
// function CtaBlock({ sub }: { sub: SubSite }) {
//   return (
//     <div
//       className="mt-16 rounded-2xl p-8 text-center md:p-12"
//       style={{
//         background: `linear-gradient(135deg, ${sub.color}12, ${sub.color}06)`,
//         border: `1px solid ${sub.color}20`,
//       }}
//     >
//       <h3 className="font-['cooper'] text-2xl font-bold text-foreground md:text-3xl">
//         Ready to dive into {sub.name}?
//       </h3>
//       <p className="mx-auto mt-3 max-w-lg font-sans text-muted-foreground">
//         Access the full suite of tools, data, and resources that {sub.name}{" "}
//         offers.
//       </p>
//       <button
//         className="mt-6 rounded-full px-8 py-3 text-sm font-sans font-semibold text-white shadow-lg transition-transform hover:scale-105"
//         style={{ backgroundColor: sub.color }}
//       >
//         Launch {sub.name}
//       </button>
//     </div>
//   )
// }

/* ─── TIGER CENTRE tabs ─── */

/* ─── ACADEMY tabs ─── */
function AcademyGallery({ sub }: { sub: SubSite }) {
  const images = [
    { label: "Field Training — Ranthambore, 2025", bg: `${sub.color}20` },
    { label: "Certification Ceremony — Batch 12", bg: `${sub.color}15` },
    { label: "GIS Workshop — Virtual Lab", bg: `${sub.color}25` },
    { label: "Community Engagement — Tanzania", bg: `${sub.color}10` },
    { label: "Drone Mapping Exercise", bg: `${sub.color}18` },
    { label: "Guest Lecture — Prof. Singh", bg: `${sub.color}22` },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Gallery"
        description="Moments captured from our courses, workshops, and field training programs."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, i) => (
          <motion.div
            key={img.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="group overflow-hidden font-sans rounded-xl border border-border/50">
              <div
                className="flex h-48 items-center justify-center text-4xl"
                style={{ backgroundColor: img.bg }}
              >
                📷
              </div>
              <div className="bg-card p-3">
                <p className="text-sm font-medium text-foreground">
                  {img.label}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

/* ─── CAST-MP tabs ─── */

/* ─── DATA LAB tabs ─── */

/* ─── GENERIC INQUIRIES (Cyber-Int & Energy) ─── */

/* ─── SPEED TECHNOLOGIES tabs ─── */

/* ─── GLOBAL TRADE tabs ─── */

/* ─── ENERGY tabs ─── */

/* ─── Shared components ─── */
function SectionHeader({
  label,
  title,
  description,
}: {
  label: string
  title: string
  description: string
}) {
  return (
    <div className="mb-10">
      <p className="text-xs font-bold font-sans uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </p>
      <h2 className="mt-2 font-['cooper'] text-3xl font-bold text-foreground md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl font-sans text-muted-foreground">
        {description}
      </p>
    </div>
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
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
        for
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
        GEOINT, GEOSPATIAL, GEOSCIENCES, INFORNATION SECURITY, INFORMATION
        TECHNOLOGY, ENVIRONMENTAL and HUMAN CAPACITY DEVELOPMENT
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
                <div>
                  <h3 className="font-[cooper] text-base font-semibold text-reslarc-gold">
                    RESLARC {sub.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{sub.tagline}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed font-sans text-muted-foreground">
                {sub.description}
              </p>
              <div className="mt-4 flex font-sans flex-wrap gap-2">
                {sub.specializations.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="rounded-full py-1 text-[13px] font-medium"
                    style={{
                      backgroundColor: `${sub.color}10`,
                      color: sub.color,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  </section>
)

export default SubSiteContent
