export interface SubSite {
  id: string
  name: string
  tagline: string
  description: string
  overview: string
  color: string
  features: { title: string; description: string }[]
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
    overview : "An elite advanced intelligence, training, and operational simulation center focused on building high-performance capabilities.",
    features: [
      {
        title: "Multimedia Galleries",
        description:
          "High-resolution imagery and video documentation from the field.",
      },
      {
        title: "Project Tracking",
        description:
          "Real-time monitoring of ongoing conservation initiatives.",
      },
      {
        title: "Impact Reports",
        description: "Data-driven assessments of conservation outcomes.",
      },
      {
        title: "Species Monitoring",
        description: "Population tracking and habitat analysis tools.",
      },
    ],
    specializations: [
      "Tactical GEOINT Training",
      "Simulation & Scenario-Based Exercises",
      "Defence & Security Capacity Building",
    ],
    navLinks: ["Overview",],
    heroColor: "bg-black",
  },
  {
    id: "academy",
    name: "Academy",
    tagline: "To develop and sustain professionalism",
    description:
      "RESLARC Academy is the unit that is responsible for delivering world-class Human Capacity Development in all our areas of Business and Service Industry.",
    color: "hsl(220 75% 50%)",
    overview: "The knowledge and capacity development arm of RESLARC Group, delivering professional education and certification programs.",
    features: [
      {
        title: "Learning Management",
        description: "Full-featured LMS with structured learning paths.",
      },
      {
        title: "Course Registration",
        description: "Seamless enrollment across all program offerings.",
      },
      {
        title: "Certification",
        description: "Accredited certificates for completed programs.",
      },
      {
        title: "Live Workshops",
        description: "Interactive sessions with industry experts.",
      },
    ],
    specializations: [
      "GEOINT Certification Programs",
      "Technical Training (GIS, Remote Sensing, AI)",
      "Executive Leadership Programs",
    ],
    navLinks: [
      "Overview",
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
    overview: "A specialized center for advanced geospatial technologies, mapping, and spatial data infrastructure.",
    features: [
      {
        title: "Document Repository",
        description: "Organized archive of policy documents and frameworks.",
      },
      {
        title: "White Papers",
        description: "In-depth research publications and position papers.",
      },
      {
        title: "Stakeholder Portals",
        description: "Dedicated access points for partners and collaborators.",
      },
      {
        title: "Policy Analytics",
        description: "Track policy impact and implementation progress.",
      },
    ],
    specializations: ["Advanced Mapping Systems", "Photogrammetry & LiDAR"],
    navLinks: ["Overview"],
    heroColor: "bg-black",
  },
  {
    id: "data-lab",
    name: "Data Lab",
    tagline: "Data As A Service",
    description:
      "RESLARC Data Lab focuses on advanced geospatial data analytics, artificial intelligence applications, and spatial data science. The lab develops innovative solutions for big data processing, predictive analytics, and intelligence driven decision support systems.",
    color: "hsl(190 80% 42%)",
    overview: "A cutting edge data science and analytics hub focused on transforming data into actionable intelligence.",
    features: [
      {
        title: "Interactive Dashboards",
        description: "Real-time data visualization and exploration tools.",
      },
      {
        title: "Data Visualization",
        description: "Beautiful charts, maps, and infographics.",
      },
      {
        title: "API Documentation",
        description: "Open data access for researchers and developers.",
      },
      {
        title: "Machine Learning",
        description: "AI-powered analytics and predictive modeling.",
      },
    ],
    specializations: [
      "Big Data Analytics",
      "AI & Machine Learning Models",
      "Predictive Intelligence Systems",
      "Data Visualization Dashboards",
      "National Spatial Data Infrastructure (NSDI)",
    ],
    navLinks: ["Overview"],
    heroColor: "bg-black",
  },
  {
    id: "bio-eco",
    name: "Bio-Eco",
    tagline: "A leader in environmental and climate intelligence in Africa",
    description:
      "RESLARC BIO-ECO focuses on environmental intelligence, biodiversity monitoring, ecological assessments, and climate analysis. The company integrates geospatial technologies with environmental science to support sustainable development and conservation.",
    color: "hsl(145 65% 38%)",
    overview: "Focused on environmental intelligence, biodiversity monitoring, and ecological sustainability solutions.",
    features: [
      {
        title: "Species Databases",
        description: "Comprehensive biodiversity catalogues and taxonomies.",
      },
      {
        title: "Field Study Logs",
        description: "Digital fieldwork documentation and collaboration.",
      },
      {
        title: "Environmental Monitoring",
        description: "Sensor data, climate tracking, and habitat health.",
      },
      {
        title: "Research Publications",
        description: "Peer-reviewed findings and open-access journals.",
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
    overview: "A specialized unit delivering cyber intelligence, digital security, and cyber risk solutions.",
    features: [
      {
        title: "Threat Intelligence",
        description:
          "Real-time monitoring of cyber threats targeting conservation networks.",
      },
      {
        title: "Digital Forensics",
        description: "Investigating cyber incidents and wildlife cybercrime.",
      },
      {
        title: "Infrastructure Security",
        description:
          "Hardening IT systems across field stations and research centers.",
      },
      {
        title: "Security Training",
        description:
          "Awareness programs for staff on data protection and phishing prevention.",
      },
    ],
    specializations: [
      "Cyber Threat Intelligence",
      "Digital Forensics",
      "Cybersecurity Architecture",
      "Critical Infrastructure Protection",
    ],
    navLinks: ["Overview"],
    heroColor: "bg-black",
  },
  {
    id: "speed-technologies",
    name: "SpeedTechnologies",
    tagline: "A driver of digital transformation and innovation",
    description:
      "RESLARC SpeedTechnologies provides technology engineering services, geospatial systems development, and digital infrastructure solutions.",
    color: "hsl(45 90% 48%)",
    overview: "A technology innovation arm developing high-performance systems and digital platforms.",
    features: [
      {
        title: "Rapid Prototyping",
        description:
          "Fast iteration on hardware and software solutions for field deployment.",
      },
      {
        title: "IoT Solutions",
        description:
          "Connected sensor networks for real-time environmental monitoring.",
      },
      {
        title: "AI & Machine Learning",
        description:
          "Intelligent systems for species identification and behavior analysis.",
      },
      {
        title: "Open Source Tools",
        description: "Community-driven conservation technology platforms.",
      },
    ],
    specializations: [
      "Software Development",
      "Command & Control Systems",
      "Smart Platforms & Automation",
    ],
    navLinks: ["Overview"],
    heroColor: "bg-black",
  },
  {
    id: "global-trade",
    name: "Global Trade",
    tagline: "A gateway for intelligent global commerce",
    description:
      "RESLARC Global Trade manages the international procurement, supply chain operations, and global partnerships of the RESLARC Group.",
    color: "hsl(170 60% 40%)",
    overview: "Handles strategic trade intelligence, logistics, and international business facilitation.",
    features: [
      {
        title: "Trade Monitoring",
        description:
          "Tracking legal and illegal wildlife trade flows globally.",
      },
      {
        title: "Compliance Frameworks",
        description: "CITES-aligned regulatory tools and reporting systems.",
      },
      {
        title: "Market Intelligence",
        description: "Analysis of trade patterns, pricing, and demand trends.",
      },
      {
        title: "Enforcement Support",
        description: "Tools and training for customs and border agencies.",
      },
    ],
    specializations: [
      "Trade Intelligence",
      "Supply Chain Analytics",
      "Cross Border Business Advisory",
    ],
    navLinks: ["Overview"],
    heroColor: "bg-black",
  },
  {
    id: "energy",
    name: "Energy",
    tagline: "A strategic partner in energy intelligence and sustainability",
    description:
      "RESLARC Energy focuses on geospatial intelligence applications in the energy sector, including oil and gas mapping, infrastructure monitoring, and environmental impact analysis.",
    color: "hsl(55 75% 50%)",
    overview: "Focused on energy intelligence, resource mapping, and sustainable energy solutions.",
    features: [
      {
        title: "Solar Deployments",
        description:
          "Off-grid solar systems for remote research stations and ranger posts.",
      },
      {
        title: "Energy Audits",
        description:
          "Comprehensive assessments of energy use across conservation facilities.",
      },
      {
        title: "Carbon Tracking",
        description: "Measuring and offsetting operational carbon emissions.",
      },
      {
        title: "Micro-grid Design",
        description: "Custom renewable energy micro-grids for protected areas.",
      },
    ],
    specializations: [
      "Oil & Gas Intelligence",
      "Renewable Energy Mapping",
      "Energy Risk Analysis",
    ],
    navLinks: ["Overview"],
    heroColor: "bg-black",
  },
]
