export interface SubSite {
  id: string
  name: string
  tagline: string
  description: string
  color: string
  icon: string
  features: { title: string; description: string; icon: string }[]
  navLinks: string[]
  heroColor: string
  // Add these new optional fields:
  projects?: { title: string; status: string; description: string }[]
  gallery?: { id: string; url: string; caption: string }[]
  reports?: { title: string; date: string; size: string }[]
}

export const subsites: SubSite[] = [
  {
    id: "tiger-centre",
    name: "Tiger Centre",
    tagline: "Research & Conservation",
    description:
      "RESLARC Tiger Centre uses cutting edge tools and access to industry leading satellite imagery, robust human geography and a robust collect of datasets covering the entire Nigeria nation.",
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
    // NEW DATA added here:
    projects: [
      {
        title: "Project Ranthambore",
        status: "Active",
        description:
          "Monitoring the increasing population density in sector 4 using AI-powered camera traps.",
      },
      {
        title: "Corridor Restoration",
        status: "Planning",
        description:
          "Mapping safe transit routes between isolated forest reserves to promote genetic diversity.",
      },
    ],
    gallery: [
      {
        id: "img1",
        url: "https://images.unsplash.com/photo-1549471013-3364d7220b75?w=500&q=80",
        caption: "Bengal Tiger spotted at dawn.",
      },
      {
        id: "img2",
        url: "https://images.unsplash.com/photo-1615829337586-304b5006dcc6?w=500&q=80",
        caption: "Cub playing in the long grass.",
      },
      {
        id: "img3",
        url: "https://images.unsplash.com/photo-1506161838645-3642eaeb3b76?w=500&q=80",
        caption: "Monitoring station setup.",
      },
    ],
    reports: [
      {
        title: "2025 Annual Population Census",
        date: "Jan 2026",
        size: "2.4 MB PDF",
      },
      {
        title: "Human-Wildlife Conflict Mitigation",
        date: "Nov 2025",
        size: "1.1 MB PDF",
      },
    ],
  },
  {
    id: "academy",
    name: "Academy",
    tagline: "Education & Training",
    description:
      "RESLARC Academy is the unit that is responsible for delivering world-class Human Capacity Development in all our areas of Business and Service Industry.",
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
  },
  {
    id: "cast-mp",
    name: "Cast-MP",
    tagline: "Policy & Management",
    description:
      "RESLARC Cast-MP is RESLARC Centre for Advanced Spatial Technologies & Mapping. This is the geospatial and map production arm of RESLARC.",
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
  },
  {
    id: "data-lab",
    name: "Data Lab",
    tagline: "Analytics & Technology",
    description:
      "RESLARC Data Lab was established with a mission to help Nigeria maximize value from data and lead our nation to a data powered future.",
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
  },
  {
    id: "bio-eco",
    name: "Bio-Eco",
    tagline: "Biological & Ecological Research",
    description:
      "Information LOADING....",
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
},
  {
    id: "Cyber-Int",
    name: "Cyber-Int",
    tagline: "RESLARC'S Cyber-Int",
    description:
      "Cyber Intelligence is the knowledge that allows you to prevent or mitigate cyber-attacks by studying the threat data and provide information on adversaries.",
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
},
  {
    id: "SpeedTechnologies",
    name: "SpeedTechnologies",
    tagline: "RESLARC'S  SpeedTechnologies",
    description:
      "RESLARC Speed Technologies is the Research and Development of RESLARC whose mission is to harness advanced technologies to provide indigenous solutions to Nigeria's technical challenges.",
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
},
  {
    id: "Global Trade",
    name: "Global Trade",
    tagline: "RESLARC'S Global Trade",
    description:
      "Information LOADING....",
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
},
  {
    id: "Energy",
    name: "Energy",
    tagline: "RESLARC'S Energy",
    description:
      "Information LOADING....",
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
},
]
