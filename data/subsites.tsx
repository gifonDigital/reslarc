export interface SubSite {
  id: string
  name: string
  tagline: string
  description: string
  color: string
  icon: string
  features: { title: string; description: string; icon: string }[]
  specializations: string[]
  navLinks: string[]
  heroColor: string
}

export const subsites: SubSite[] = [
  {
    id: "tiger-centre",
    name: "Tiger Centre",
    tagline: "The power of Visualization tools to GEOINT",
    description:
      "The RESLARC Tiger Centre serves as the operational hub for advanced geospatial intelligence analysis and mission critical spatial analytics. The centre provides services in satellite imagery analysis, intelligence mapping, and operational geospatial support for government and security institutions.",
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
    specializations: [
      "Tactical GEOINT Training",
      "Simulation & Scenario-Based Exercises",
      "Defence & Security Capacity Building",
    ],
    navLinks: ["Overview", "What We Do", "Our Services"],
    heroColor: "bg-black",
  },
  {
    id: "academy",
    name: "Academy",
    tagline: "To develop and sustain professionalism",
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
    specializations: [
      "GEOINT Certification Programs",
      "Technical Training (GIS, Remote Sensing, AI)",
      "Executive Leadership Programs",
    ],
    navLinks: [
      "Overview",
      "Courses",
      "Certification",
      "Up-coming Workshops",
      "Gallery",
    ],
    heroColor: "bg-black",
  },
  {
    id: "cast-mp",
    name: "Cast-MP",
    tagline:
      "Centre for Advanced Spatial Technologies & Mapping. A technical powerhouse in advanced spatial technologies",
    description:
      "CAST-MP specializes in advanced spatial technologies, aerial mapping, geospatial infrastructure development, and precision mapping services.",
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
    specializations: ["Advanced Mapping Systems", "Photogrammetry & LiDAR"],
    navLinks: ["Overview", "What We Do", "Solutions"],
    heroColor: "bg-black",
  },
  {
    id: "data-lab",
    name: "Data Lab",
    tagline: "Data As A Service",
    description:
      "RESLARC Data Lab focuses on advanced geospatial data analytics, artificial intelligence applications, and spatial data science. The lab develops innovative solutions for big data processing, predictive analytics, and intelligence driven decision support systems.",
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
    specializations: [
      "Big Data Analytics",
      "AI & Machine Learning Models",
      "Predictive Intelligence Systems",
      "Data Visualization Dashboards",
      "National Spatial Data Infrastructure (NSDI)",
    ],
    navLinks: ["Overview", "Inquiries"],
    heroColor: "bg-black",
  },
  {
    id: "bio-eco",
    name: "Bio-Eco",
    tagline: "A leader in environmental and climate intelligence in Africa",
    description:
      "RESLARC BIO-ECO focuses on environmental intelligence, biodiversity monitoring, ecological assessments, and climate analysis. The company integrates geospatial technologies with environmental science to support sustainable development and conservation.",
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
    specializations: [
      "Climate Intelligence Systems",
      "Environmental Monitoring (Satellite-based)",
      "Natural Resource Management",
    ],
    navLinks: ["Overview"],
    heroColor: "bg-black",
  },
  {
    id: "cyber-int",
    name: "Cyber-Int",
    tagline: "A trusted cybersecurity and cyber intelligence partner",
    description:
      "RESLARC Cyber-Int provides capabilities in cyber intelligence, digital forensics, cyber threat analysis, and information security. The company supports organizations in strengthening cyber situational awareness and digital security infrastructures.",
    color: "hsl(350 70% 45%)",
    icon: "🛡️",
    features: [
      {
        title: "Threat Intelligence",
        description:
          "Real-time monitoring of cyber threats targeting conservation networks.",
        icon: "🔍",
      },
      {
        title: "Digital Forensics",
        description: "Investigating cyber incidents and wildlife cybercrime.",
        icon: "🔬",
      },
      {
        title: "Infrastructure Security",
        description:
          "Hardening IT systems across field stations and research centers.",
        icon: "🏗️",
      },
      {
        title: "Security Training",
        description:
          "Awareness programs for staff on data protection and phishing prevention.",
        icon: "📖",
      },
    ],
    specializations: [
      "Cyber Threat Intelligence",
      "Digital Forensics",
      "Cybersecurity Architecture",
      "Critical Infrastructure Protection",
    ],
    navLinks: ["Overview", "Inquiries"],
    heroColor: "bg-black",
  },
  {
    id: "speed-technologies",
    name: "SpeedTechnologies",
    tagline: "A driver of digital transformation and innovation",
    description:
      "RESLARC SpeedTechnologies provides technology engineering services, geospatial systems development, and digital infrastructure solutions.",
    color: "hsl(45 90% 48%)",
    icon: "⚡",
    features: [
      {
        title: "Rapid Prototyping",
        description:
          "Fast iteration on hardware and software solutions for field deployment.",
        icon: "🚀",
      },
      {
        title: "IoT Solutions",
        description:
          "Connected sensor networks for real-time environmental monitoring.",
        icon: "📡",
      },
      {
        title: "AI & Machine Learning",
        description:
          "Intelligent systems for species identification and behavior analysis.",
        icon: "🤖",
      },
      {
        title: "Open Source Tools",
        description: "Community-driven conservation technology platforms.",
        icon: "🔧",
      },
    ],
    specializations: [
      "Software Development",
      "Command & Control Systems",
      "Smart Platforms & Automation",
    ],
    navLinks: ["Overview", "Research", "Join Us"],
    heroColor: "bg-black",
  },
  {
    id: "global-trade",
    name: "Global Trade",
    tagline: "A gateway for intelligent global commerce",
    description:
      "RESLARC Global Trade manages the international procurement, supply chain operations, and global partnerships of the RESLARC Group.",
    color: "hsl(170 60% 40%)",
    icon: "🌐",
    features: [
      {
        title: "Trade Monitoring",
        description:
          "Tracking legal and illegal wildlife trade flows globally.",
        icon: "📦",
      },
      {
        title: "Compliance Frameworks",
        description: "CITES-aligned regulatory tools and reporting systems.",
        icon: "✅",
      },
      {
        title: "Market Intelligence",
        description: "Analysis of trade patterns, pricing, and demand trends.",
        icon: "📊",
      },
      {
        title: "Enforcement Support",
        description: "Tools and training for customs and border agencies.",
        icon: "🛃",
      },
    ],
    specializations: [
      "Trade Intelligence",
      "Supply Chain Analytics",
      "Cross Border Business Advisory",
    ],
    navLinks: ["Overview", "Our Services", "Work With Us"],
    heroColor: "bg-black",
  },
  {
    id: "energy",
    name: "Energy",
    tagline: "A strategic partner in energy intelligence and sustainability",
    description:
      "RESLARC Energy focuses on geospatial intelligence applications in the energy sector, including oil and gas mapping, infrastructure monitoring, and environmental impact analysis.",
    color: "hsl(55 75% 50%)",
    icon: "🔋",
    features: [
      {
        title: "Solar Deployments",
        description:
          "Off-grid solar systems for remote research stations and ranger posts.",
        icon: "☀️",
      },
      {
        title: "Energy Audits",
        description:
          "Comprehensive assessments of energy use across conservation facilities.",
        icon: "📋",
      },
      {
        title: "Carbon Tracking",
        description: "Measuring and offsetting operational carbon emissions.",
        icon: "🌱",
      },
      {
        title: "Micro-grid Design",
        description: "Custom renewable energy micro-grids for protected areas.",
        icon: "⚙️",
      },
    ],
    specializations: [
      "Oil & Gas Intelligence",
      "Renewable Energy Mapping",
      "Energy Risk Analysis",
    ],
    navLinks: ["Overview", "Who Are We", "Inquiries"],
    heroColor: "bg-black",
  },
]
