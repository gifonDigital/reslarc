export interface SubSite {
  id: string
  name: string
  tagline: string
  description: string
  color: string
  icon: string
  features: { title: string; description: string; icon: string }[]
  navLinks: string[]
  heroGradient: string
  heroColor: string
}

export const subsites: SubSite[] = [
  {
    id: "tiger-centre",
    name: "Tiger Centre",
    tagline: "Research & Conservation",
    description:
      "Driving impactful wildlife conservation through cutting-edge research, multimedia documentation, and transparent impact reporting.",
    color: "hsl(25 90% 50%)",
    icon: "🐯",
    features: [
      {
        title: "Multimedia Galleries",
        description:
          "High-resolution imagery and video documentation from the field.",
        icon: "📸",
      },
      {
        title: "Project Tracking",
        description:
          "Real-time monitoring of ongoing conservation initiatives.",
        icon: "📊",
      },
      {
        title: "Impact Reports",
        description: "Data-driven assessments of conservation outcomes.",
        icon: "📈",
      },
      {
        title: "Species Monitoring",
        description: "Population tracking and habitat analysis tools.",
        icon: "🔍",
      },
    ],
    navLinks: ["Overview", "Projects", "Gallery", "Reports"],
    heroColor: "bg-black",
    heroGradient:
      "linear-gradient(135deg, hsl(25 90% 50% / 0.9), hsl(35 85% 55% / 0.8))",
  },
  {
    id: "academy",
    name: "Academy",
    tagline: "Education & Training",
    description:
      "Empowering the next generation of researchers and conservationists through world-class training programs and certifications.",
    color: "hsl(220 75% 50%)",
    icon: "🎓",
    features: [
      {
        title: "Learning Management",
        description: "Full-featured LMS with structured learning paths.",
        icon: "📚",
      },
      {
        title: "Course Registration",
        description: "Seamless enrollment across all program offerings.",
        icon: "✍️",
      },
      {
        title: "Certification",
        description: "Accredited certificates for completed programs.",
        icon: "🏆",
      },
      {
        title: "Live Workshops",
        description: "Interactive sessions with industry experts.",
        icon: "🎯",
      },
    ],
    navLinks: ["Overview", "Courses", "Certifications", "Workshops"],
    heroColor: "bg-black",
    heroGradient:
      "linear-gradient(135deg, hsl(220 75% 50% / 0.9), hsl(240 65% 55% / 0.8))",
  },
  {
    id: "cast-mp",
    name: "Cast-MP",
    tagline: "Policy & Management",
    description:
      "Centralizing policy frameworks, stakeholder engagement, and institutional knowledge for informed decision-making.",
    color: "hsl(280 60% 50%)",
    icon: "📋",
    features: [
      {
        title: "Document Repository",
        description: "Organized archive of policy documents and frameworks.",
        icon: "📁",
      },
      {
        title: "White Papers",
        description: "In-depth research publications and position papers.",
        icon: "📄",
      },
      {
        title: "Stakeholder Portals",
        description: "Dedicated access points for partners and collaborators.",
        icon: "🤝",
      },
      {
        title: "Policy Analytics",
        description: "Track policy impact and implementation progress.",
        icon: "📊",
      },
    ],
    navLinks: ["Overview", "Documents", "Publications", "Partners"],
    heroColor: "bg-black",
    heroGradient:
      "linear-gradient(135deg, hsl(280 60% 50% / 0.9), hsl(300 55% 55% / 0.8))",
  },
  {
    id: "data-lab",
    name: "Data Lab",
    tagline: "Analytics & Technology",
    description:
      "Transforming raw data into actionable intelligence through interactive dashboards, advanced analytics, and open APIs.",
    color: "hsl(190 80% 42%)",
    icon: "📊",
    features: [
      {
        title: "Interactive Dashboards",
        description: "Real-time data visualization and exploration tools.",
        icon: "📈",
      },
      {
        title: "Data Visualization",
        description: "Beautiful charts, maps, and infographics.",
        icon: "🗺️",
      },
      {
        title: "API Documentation",
        description: "Open data access for researchers and developers.",
        icon: "⚡",
      },
      {
        title: "Machine Learning",
        description: "AI-powered analytics and predictive modeling.",
        icon: "🤖",
      },
    ],
    navLinks: ["Overview", "Dashboards", "APIs", "Tools"],
    heroColor: "bg-black",
    heroGradient:
      "linear-gradient(135deg, hsl(190 80% 42% / 0.9), hsl(200 75% 48% / 0.8))",
  },
  {
    id: "bio-eco",
    name: "Bio-Eco",
    tagline: "Biological & Ecological Research",
    description:
      "Advancing our understanding of ecosystems through comprehensive species databases, field studies, and environmental monitoring.",
    color: "hsl(145 65% 38%)",
    icon: "🌿",
    features: [
      {
        title: "Species Databases",
        description: "Comprehensive biodiversity catalogues and taxonomies.",
        icon: "🦋",
      },
      {
        title: "Field Study Logs",
        description: "Digital fieldwork documentation and collaboration.",
        icon: "📝",
      },
      {
        title: "Environmental Monitoring",
        description: "Sensor data, climate tracking, and habitat health.",
        icon: "🌍",
      },
      {
        title: "Research Publications",
        description: "Peer-reviewed findings and open-access journals.",
        icon: "📰",
      },
    ],
    navLinks: ["Overview", "Species", "Field Studies", "Monitoring"],
    heroColor: "bg-black",
    heroGradient:
      "linear-gradient(135deg, hsl(145 65% 38% / 0.9), hsl(160 60% 42% / 0.8))",
  },
]
