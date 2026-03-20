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
      "What We Do": () => <TigerWhatWeDo sub={sub} />,
      "Our Services": () => <TigerServices sub={sub} />,
    },
    academy: {
      Overview: () => <OverviewTab sub={sub} />,
      Courses: () => <AcademyCourses sub={sub} />,
      Certification: () => <AcademyCertification sub={sub} />,
      "Up-coming Workshops": () => <AcademyWorkshops sub={sub} />,
      Gallery: () => <AcademyGallery sub={sub} />,
    },
    "cast-mp": {
      Overview: () => <OverviewTab sub={sub} />,
      "What We Do": () => <CastMPWhatWeDo sub={sub} />,
      Solutions: () => <CastMPSolutions sub={sub} />,
    },
    "data-lab": {
      Overview: () => <OverviewTab sub={sub} />,
      Inquiries: () => <DataLabInquiries sub={sub} />,
    },
    "bio-eco": {
      Overview: () => <OverviewTab sub={sub} />,
    },
    "cyber-int": {
      Overview: () => <OverviewTab sub={sub} />,
      Inquiries: () => <GenericInquiries sub={sub} />,
    },
    "speed-technologies": {
      Overview: () => <OverviewTab sub={sub} />,
      Research: () => <SpeedResearch sub={sub} />,
      "Join Us": () => <SpeedJoinUs sub={sub} />,
    },
    "global-trade": {
      Overview: () => <OverviewTab sub={sub} />,
      "Our Services": () => <GlobalTradeServices sub={sub} />,
      "Work With Us": () => <GlobalTradeWorkWithUs sub={sub} />,
    },
    energy: {
      Overview: () => <OverviewTab sub={sub} />,
      "Who Are We": () => <EnergyWhoAreWe sub={sub} />,
      Inquiries: () => <GenericInquiries sub={sub} />,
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
        <h2 className="mt-2 font-['Sora'] text-3xl font-bold text-foreground md:text-4xl">
          What's inside {sub.name}
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          {sub.description}
        </p>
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
                <h3 className="mb-2 font-['Sora'] text-base font-semibold text-foreground">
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
      <CtaBlock sub={sub} />
    </>
  )
}

/* ─── CTA Block ─── */
function CtaBlock({ sub }: { sub: SubSite }) {
  return (
    <div
      className="mt-16 rounded-2xl p-8 text-center md:p-12"
      style={{
        background: `linear-gradient(135deg, ${sub.color}12, ${sub.color}06)`,
        border: `1px solid ${sub.color}20`,
      }}
    >
      <h3 className="font-['Sora'] text-2xl font-bold text-foreground md:text-3xl">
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
  )
}

/* ─── TIGER CENTRE tabs ─── */
function TigerWhatWeDo({ sub }: { sub: SubSite }) {
  const items = [
    {
      title: "Wildlife Conservation",
      desc: "We protect endangered species through direct field interventions, anti-poaching patrols, and habitat restoration programs across critical ecosystems.",
    },
    {
      title: "Research & Documentation",
      desc: "Our team conducts longitudinal studies on tiger populations, prey dynamics, and corridor connectivity using camera traps, GPS collaring, and eDNA sampling.",
    },
    {
      title: "Community Engagement",
      desc: "We work with local communities living around tiger reserves to develop sustainable livelihoods that reduce human-wildlife conflict.",
    },
    {
      title: "Policy Advocacy",
      desc: "We provide evidence-based recommendations to governments and international bodies to strengthen wildlife protection legislation.",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="What We Do"
        description="Tiger Centre drives impactful conservation through science, community engagement, and strategic policy advocacy."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg text-lg"
                style={{ backgroundColor: `${sub.color}15` }}
              >
                {i + 1}
              </div>
              <h3 className="mb-2 font-['Sora'] text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

function TigerServices({ sub }: { sub: SubSite }) {
  const services = [
    {
      title: "Biodiversity Surveys",
      desc: "Comprehensive species inventories and habitat assessments for protected areas and development projects.",
      icon: "🔬",
    },
    {
      title: "GIS & Remote Sensing",
      desc: "Spatial analysis, land-use mapping, and deforestation monitoring using satellite imagery.",
      icon: "🛰️",
    },
    {
      title: "Environmental Impact Assessments",
      desc: "Detailed EIA reports for infrastructure and industrial projects near sensitive habitats.",
      icon: "📋",
    },
    {
      title: "Training & Capacity Building",
      desc: "Field training for forest department staff, rangers, and community conservation volunteers.",
      icon: "🎓",
    },
    {
      title: "Conservation Technology",
      desc: "Deployment and maintenance of camera traps, acoustic monitors, and wildlife tracking systems.",
      icon: "📡",
    },
    {
      title: "Report & Publication",
      desc: "High-quality conservation reports, peer-reviewed papers, and multimedia documentation.",
      icon: "📊",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Our Services"
        description="We offer specialized services to governments, NGOs, and private organizations committed to wildlife conservation."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <span className="text-3xl">{s.icon}</span>
                <h3 className="mt-4 mb-2 font-['Sora'] text-base font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  )
}

/* ─── ACADEMY tabs ─── */
function AcademyCourses({ sub }: { sub: SubSite }) {
  const courses = [
    {
      title: "Wildlife Biology Fundamentals",
      duration: "12 weeks",
      level: "Beginner",
      desc: "An introductory course covering mammalian ecology, behavioral studies, and conservation biology principles.",
    },
    {
      title: "Advanced Field Research Methods",
      duration: "8 weeks",
      level: "Advanced",
      desc: "Hands-on training in camera trapping, radio telemetry, line transects, and statistical analysis for wildlife data.",
    },
    {
      title: "Conservation Policy & Governance",
      duration: "6 weeks",
      level: "Intermediate",
      desc: "Understanding international frameworks like CITES, CBD, and national wildlife protection acts.",
    },
    {
      title: "GIS for Conservation",
      duration: "10 weeks",
      level: "Intermediate",
      desc: "Practical GIS and remote sensing applications for habitat mapping, corridor planning, and landscape analysis.",
    },
    {
      title: "Community-based Conservation",
      duration: "4 weeks",
      level: "Beginner",
      desc: "Strategies for engaging local communities in conservation, developing eco-tourism, and conflict resolution.",
    },
    {
      title: "Data Science for Ecology",
      duration: "8 weeks",
      level: "Advanced",
      desc: "R programming, statistical modeling, and machine learning applications in ecological research.",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Our Courses"
        description="Comprehensive courses designed by leading researchers and conservation practitioners."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-3 flex items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: `${sub.color}15`,
                      color: sub.color,
                    }}
                  >
                    {c.level}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {c.duration}
                  </span>
                </div>
                <h3 className="mb-2 font-['Sora'] text-base font-semibold text-foreground">
                  {c.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.desc}
                </p>
                <button
                  className="mt-4 text-sm font-medium transition-colors hover:underline"
                  style={{ color: sub.color }}
                >
                  Enroll Now →
                </button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  )
}

function AcademyCertification({ sub }: { sub: SubSite }) {
  const certs = [
    {
      title: "Certified Wildlife Researcher (CWR)",
      desc: "A professional credential for individuals demonstrating expertise in wildlife research methodologies, data collection, and analysis.",
      requirements: "Complete 3 core courses + field practicum",
    },
    {
      title: "Conservation Management Professional (CMP)",
      desc: "Recognizes proficiency in conservation project planning, stakeholder management, and impact assessment.",
      requirements: "Complete 4 courses + capstone project",
    },
    {
      title: "GIS & Remote Sensing Specialist",
      desc: "Validates skills in spatial analysis, satellite data interpretation, and conservation mapping tools.",
      requirements: "Complete GIS course + portfolio submission",
    },
    {
      title: "Community Conservation Leader",
      desc: "Awards individuals skilled in community engagement, participatory approaches, and eco-enterprise development.",
      requirements: "Complete 2 courses + community project",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Certification Programs"
        description="Earn accredited certifications that validate your expertise and advance your conservation career."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg text-xl"
                style={{ backgroundColor: `${sub.color}15` }}
              >
                🏆
              </div>
              <h3 className="mb-2 font-['Sora'] text-lg font-semibold text-foreground">
                {c.title}
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                {c.desc}
              </p>
              <p className="text-xs font-medium text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Requirements:
                </span>{" "}
                {c.requirements}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

function AcademyWorkshops({ sub }: { sub: SubSite }) {
  const workshops = [
    {
      title: "Camera Trap Data Analysis",
      date: "April 15–17, 2026",
      location: "Nairobi, Kenya",
      spots: 25,
    },
    {
      title: "Drone Mapping for Conservation",
      date: "May 8–10, 2026",
      location: "Virtual",
      spots: 40,
    },
    {
      title: "Human-Wildlife Conflict Resolution",
      date: "June 22–24, 2026",
      location: "New Delhi, India",
      spots: 30,
    },
    {
      title: "eDNA Sampling Techniques",
      date: "July 12–13, 2026",
      location: "São Paulo, Brazil",
      spots: 20,
    },
    {
      title: "Conservation Finance & Fundraising",
      date: "August 5–7, 2026",
      location: "Virtual",
      spots: 50,
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Up-coming Workshops"
        description="Interactive, hands-on workshops led by industry experts and field practitioners."
      />
      <div className="space-y-4">
        {workshops.map((w, i) => (
          <motion.div
            key={w.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex flex-col gap-4 rounded-xl border border-border/50 bg-card p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-['Sora'] text-base font-semibold text-foreground">
                  {w.title}
                </h3>
                <div className="mt-1 flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span>📅 {w.date}</span>
                  <span>📍 {w.location}</span>
                  <span>👥 {w.spots} spots available</span>
                </div>
              </div>
              <button
                className="shrink-0 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
                style={{ backgroundColor: sub.color }}
              >
                Register
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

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
            <div className="group overflow-hidden rounded-xl border border-border/50">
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
function CastMPWhatWeDo({ sub }: { sub: SubSite }) {
  const items = [
    {
      title: "Policy Research & Analysis",
      desc: "We conduct rigorous policy analysis on conservation legislation, land-use governance, and environmental regulations across jurisdictions.",
    },
    {
      title: "Stakeholder Coordination",
      desc: "Facilitating dialogue between government agencies, NGOs, community groups, and private sector partners to align conservation objectives.",
    },
    {
      title: "Institutional Capacity Building",
      desc: "Strengthening the organizational frameworks and governance structures of conservation institutions and protected area authorities.",
    },
    {
      title: "Knowledge Management",
      desc: "Curating, archiving, and disseminating critical policy documents, best practices, and institutional knowledge for decision-makers.",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="What We Do"
        description="Cast-MP bridges the gap between conservation science and policy implementation."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg text-lg font-bold"
                style={{ backgroundColor: `${sub.color}15`, color: sub.color }}
              >
                {i + 1}
              </div>
              <h3 className="mb-2 font-['Sora'] text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  )
}

function CastMPSolutions({ sub }: { sub: SubSite }) {
  const solutions = [
    {
      title: "Policy Dashboard",
      desc: "A real-time monitoring platform tracking policy implementation status, compliance metrics, and regulatory changes across regions.",
      icon: "📊",
    },
    {
      title: "Stakeholder Portal",
      desc: "Secure, role-based access for partners and collaborators to share documents, track action items, and coordinate initiatives.",
      icon: "🤝",
    },
    {
      title: "Document Management System",
      desc: "Centralized repository for policy documents, white papers, MOUs, and institutional frameworks with version control.",
      icon: "📁",
    },
    {
      title: "Impact Assessment Framework",
      desc: "Standardized tools for evaluating the effectiveness of policy interventions and conservation management strategies.",
      icon: "📈",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Solutions"
        description="Purpose-built tools and platforms for effective conservation policy management."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {solutions.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <span className="text-3xl">{s.icon}</span>
                <h3 className="mt-4 mb-2 font-['Sora'] text-base font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  )
}

/* ─── DATA LAB tabs ─── */
function DataLabInquiries({ sub }: { sub: SubSite }) {
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Inquiries"
        description="Submit data requests, access our datasets, or reach out for collaborative research opportunities."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-border/50 bg-card p-8">
          <h3 className="mb-4 font-['Sora'] text-lg font-semibold text-foreground">
            Submit a Data Request
          </h3>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
                style={{ focusRingColor: sub.color } as any}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                type="email"
                placeholder="you@institution.org"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Dataset of Interest
              </label>
              <select className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2">
                <option>Tiger Population Data</option>
                <option>Habitat Corridor Maps</option>
                <option>Climate & Weather Records</option>
                <option>Biodiversity Indices</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe your research needs..."
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
              />
            </div>
            <button
              className="w-full rounded-full py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: sub.color }}
            >
              Submit Request
            </button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-xl border border-border/50 bg-card p-6">
            <h4 className="mb-2 font-['Sora'] font-semibold text-foreground">
              Open Datasets
            </h4>
            <p className="mb-4 text-sm text-muted-foreground">
              Access publicly available datasets for research and analysis.
            </p>
            {[
              "Tiger Census 2024",
              "Prey Density Surveys",
              "Forest Cover Change (2010–2025)",
              "River Health Indicators",
            ].map((d) => (
              <div
                key={d}
                className="flex items-center justify-between border-b border-border/30 py-3 last:border-0"
              >
                <span className="text-sm text-foreground">{d}</span>
                <button
                  className="text-xs font-medium hover:underline"
                  style={{ color: sub.color }}
                >
                  Download ↓
                </button>
              </div>
            ))}
          </div>
          <div
            className="rounded-xl p-6"
            style={{
              background: `linear-gradient(135deg, ${sub.color}12, ${sub.color}06)`,
              border: `1px solid ${sub.color}20`,
            }}
          >
            <h4 className="mb-2 font-['Sora'] font-semibold text-foreground">
              Need API Access?
            </h4>
            <p className="text-sm text-muted-foreground">
              Developers and researchers can request API keys for programmatic
              access to our data infrastructure.
            </p>
            <button
              className="mt-4 text-sm font-medium hover:underline"
              style={{ color: sub.color }}
            >
              Request API Key →
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

/* ─── GENERIC INQUIRIES (Cyber-Int & Energy) ─── */
function GenericInquiries({ sub }: { sub: SubSite }) {
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Inquiries"
        description={`Get in touch with the ${sub.name} team for collaborations, questions, or service requests.`}
      />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-border/50 bg-card p-8">
          <h3 className="mb-4 font-['Sora'] text-lg font-semibold text-foreground">
            Send Us a Message
          </h3>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                type="email"
                placeholder="you@organization.org"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Subject
              </label>
              <input
                type="text"
                placeholder="How can we help?"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us more..."
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
              />
            </div>
            <button
              className="w-full rounded-full py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: sub.color }}
            >
              Submit Inquiry
            </button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-xl border border-border/50 bg-card p-6">
            <h4 className="mb-2 font-['Sora'] font-semibold text-foreground">
              Frequently Asked Questions
            </h4>
            {[
              `What services does ${sub.name} offer?`,
              `How do I partner with ${sub.name}?`,
              "What is the typical response time?",
              "Do you offer consultancy services?",
            ].map((q) => (
              <div
                key={q}
                className="border-b border-border/30 py-3 last:border-0"
              >
                <span className="text-sm text-foreground">{q}</span>
              </div>
            ))}
          </div>
          <div
            className="rounded-xl p-6"
            style={{
              background: `linear-gradient(135deg, ${sub.color}12, ${sub.color}06)`,
              border: `1px solid ${sub.color}20`,
            }}
          >
            <h4 className="mb-2 font-['Sora'] font-semibold text-foreground">
              Direct Contact
            </h4>
            <p className="text-sm text-muted-foreground">
              Email: {sub.id}@reslarc.org
            </p>
            <p className="text-sm text-muted-foreground">
              Response within 48 hours
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

/* ─── SPEED TECHNOLOGIES tabs ─── */
function SpeedResearch({ sub }: { sub: SubSite }) {
  const projects = [
    {
      title: "Autonomous Wildlife Tracking Drones",
      status: "Active",
      desc: "Developing AI-powered drones capable of autonomously tracking and identifying species across large conservation areas.",
    },
    {
      title: "Low-Power Sensor Networks",
      status: "Active",
      desc: "Designing energy-efficient IoT sensor arrays for continuous environmental monitoring in remote locations.",
    },
    {
      title: "Species Recognition AI",
      status: "Active",
      desc: "Training deep learning models on camera trap imagery to achieve 98%+ accuracy in automated species identification.",
    },
    {
      title: "Acoustic Monitoring Platform",
      status: "Beta",
      desc: "Building a scalable platform for analyzing soundscape recordings to detect species presence and poaching activity.",
    },
    {
      title: "Satellite Data Pipeline",
      status: "In Development",
      desc: "Creating automated pipelines for processing satellite imagery to detect deforestation and land-use changes.",
    },
    {
      title: "Conservation Blockchain",
      status: "Research",
      desc: "Exploring decentralized systems for transparent tracking of conservation funding and carbon credits.",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Research Projects"
        description="Our R&D team works at the intersection of technology and conservation to build transformative tools."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    backgroundColor: `${sub.color}15`,
                    color: sub.color,
                  }}
                >
                  {p.status}
                </span>
                <h3 className="mt-3 mb-2 font-['Sora'] text-base font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  )
}

function SpeedJoinUs({ sub }: { sub: SubSite }) {
  const roles = [
    {
      title: "Machine Learning Engineer",
      type: "Full-time",
      location: "Remote",
    },
    {
      title: "Embedded Systems Developer",
      type: "Full-time",
      location: "Nairobi, Kenya",
    },
    { title: "UX/UI Designer", type: "Contract", location: "Remote" },
    {
      title: "Drone Pilot & Technician",
      type: "Full-time",
      location: "Field-based",
    },
    {
      title: "Research Intern — AI for Conservation",
      type: "Internship",
      location: "Virtual",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Join Us"
        description="We're looking for talented people passionate about using technology for conservation."
      />
      <div className="space-y-4">
        {roles.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex flex-col gap-4 rounded-xl border border-border/50 bg-card p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-['Sora'] text-base font-semibold text-foreground">
                  {r.title}
                </h3>
                <div className="mt-1 flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span>💼 {r.type}</span>
                  <span>📍 {r.location}</span>
                </div>
              </div>
              <button
                className="shrink-0 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
                style={{ backgroundColor: sub.color }}
              >
                Apply Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      <CtaBlock sub={sub} />
    </>
  )
}

/* ─── GLOBAL TRADE tabs ─── */
function GlobalTradeServices({ sub }: { sub: SubSite }) {
  const services = [
    {
      title: "Trade Flow Analysis",
      desc: "Comprehensive mapping and analysis of wildlife trade routes, volumes, and patterns across borders.",
      icon: "🗺️",
    },
    {
      title: "CITES Compliance Audits",
      desc: "Detailed compliance assessments ensuring adherence to CITES regulations and national trade laws.",
      icon: "✅",
    },
    {
      title: "Market Surveillance",
      desc: "Continuous monitoring of online and physical markets for illegal wildlife products.",
      icon: "👁️",
    },
    {
      title: "Customs Training",
      desc: "Specialized training for border agents on identifying protected species and fraudulent documentation.",
      icon: "🛃",
    },
    {
      title: "Supply Chain Verification",
      desc: "End-to-end traceability systems for legal wildlife products and sustainable resources.",
      icon: "🔗",
    },
    {
      title: "Risk Assessment",
      desc: "Country-level risk profiling for wildlife trafficking and trade compliance gaps.",
      icon: "⚠️",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Our Services"
        description="Comprehensive trade monitoring and compliance services for governments, NGOs, and international agencies."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="h-full border-border/50 bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <span className="text-3xl">{s.icon}</span>
                <h3 className="mt-4 mb-2 font-['Sora'] text-base font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </>
  )
}

function GlobalTradeWorkWithUs({ sub }: { sub: SubSite }) {
  const partners = [
    {
      title: "Government Agencies",
      desc: "Partner with us to strengthen your wildlife trade enforcement and compliance capabilities.",
      icon: "🏛️",
    },
    {
      title: "International Organizations",
      desc: "Collaborate on cross-border trade monitoring and joint enforcement operations.",
      icon: "🌍",
    },
    {
      title: "Research Institutions",
      desc: "Contribute to trade data analysis, species identification, and forensic science.",
      icon: "🔬",
    },
    {
      title: "Private Sector",
      desc: "Ensure your supply chains are free from illegal wildlife products with our verification services.",
      icon: "🏢",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Work With Us"
        description="Join our global network of partners committed to ending illegal wildlife trade."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {partners.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <span className="text-3xl">{p.icon}</span>
              <h3 className="mt-3 mb-2 font-['Sora'] text-lg font-semibold text-foreground">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
              <button
                className="mt-4 text-sm font-medium hover:underline"
                style={{ color: sub.color }}
              >
                Get in Touch →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      <CtaBlock sub={sub} />
    </>
  )
}

/* ─── ENERGY tabs ─── */
function EnergyWhoAreWe({ sub }: { sub: SubSite }) {
  const sections = [
    {
      title: "Our Mission",
      desc: "To power conservation with 100% renewable energy, reducing operational costs and environmental footprint across all RESLARC field operations.",
    },
    {
      title: "Our Approach",
      desc: "We combine solar, wind, and micro-hydro technologies with smart energy management systems tailored for remote and off-grid conservation sites.",
    },
    {
      title: "Our Impact",
      desc: "Over 45 field stations powered by renewable energy, eliminating 1,200 tonnes of CO₂ annually and saving $2.3M in fuel costs since inception.",
    },
    {
      title: "Our Team",
      desc: "A multidisciplinary team of energy engineers, environmental scientists, and project managers with deep expertise in off-grid renewable systems.",
    },
  ]
  return (
    <>
      <SectionHeader
        label={sub.tagline}
        title="Who Are We"
        description="The Energy division is RESLARC's commitment to sustainable operations and climate-positive conservation."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {sections.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg text-lg font-bold"
                style={{ backgroundColor: `${sub.color}15`, color: sub.color }}
              >
                {i + 1}
              </div>
              <h3 className="mb-2 font-['Sora'] text-lg font-semibold text-foreground">
                {t.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      <CtaBlock sub={sub} />
    </>
  )
}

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
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </p>
      <h2 className="mt-2 font-['Sora'] text-3xl font-bold text-foreground md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">{description}</p>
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
                  <h3 className="font-[cooper] text-base font-semibold text-reslarc-gold">
                    RESLARC {sub.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{sub.tagline}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {sub.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {sub.specializations.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium"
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
