export interface Translations {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    experience: string;
    contact: string;
    hireMe: string;
    subtitle: string;
  };
  hero: {
    available: string;
    unavailable: string;
    greeting: string;
    iAmA: string;
    roles: string[];
    description: string;
    viewWork: string;
    letsTalk: string;
    followMe: string;
    statProjects: string;
    statYears: string;
  };
  about: {
    sectionTag: string;
    titleLight: string;
    titleHighlight: string;
    bio: string;
    bioScalable: string;
    bioAnd: string;
    bioSecure: string;
    bioRest: string;
    backendCore: string;
    dataLayer: string;
    cloudIot: string;
    education: string;
    certifications: string;
    eduTitle1: string;
    eduDesc1: string;
    eduTitle2: string;
    eduDesc2: string;
    certTitle1: string;
    certDesc1: string;
    certTitle2: string;
    certDesc2: string;
    stackModules: string;
    loaded: string;
    networkTopology: string;
  };
  services: {
    sectionTag: string;
    titleLight: string;
    titleHighlight: string;
    subtitle: string;
  };
  projects: {
    sectionTag: string;
    titleLight: string;
    titleHighlight: string;
    subtitle: string;
    allCategories: string;
    featured: string;
    keyHighlights: string;
    liveDemo: string;
    sourceCode: string;
    privateRepo: string;
  };
  experience: {
    sectionTag: string;
    titleLight: string;
    titleHighlight: string;
    subtitle: string;
    scrollHint: string;
    impactLabel: string;
    responsibilitiesLabel: string;
    overviewBtn: string;
    prevBtn: string;
    nextBtn: string;
    journeySummaryTitle: string;
    journeySummaryDesc: string;
  };
  contact: {
    sectionTag: string;
    titleLight: string;
    titleHighlight: string;
    subtitle: string;
    downloadResume: string;
    quickMessage: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    sendMessage: string;
    sending: string;
    successMessage: string;
    errorMessage: string;
    availableForHire: string;
    unavailableForHire: string;
    footer: string;
  };
}

const en: Translations = {
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    hireMe: "Hire Me",
    subtitle: "Back End Developer",
  },
  hero: {
    available: "Available for freelance & full-time",
    unavailable: "Currently engaged on a project",
    greeting: "Hey there! I'm",
    iAmA: "I'm a ",
    roles: ["Back End Developer", "API Architect", "IoT Systems Engineer", "Problem Solver"],
    description:
      "Building scalable, secure, and high-throughput backend systems with Laravel, Golang, MQTT, and Redis. Turning complex business logic into reliable APIs.",
    viewWork: "View My Work",
    letsTalk: "Let's Talk",
    followMe: "Follow me:",
    statProjects: "Projects",
    statYears: "Years",
  },
  about: {
    sectionTag: "// about.init()",
    titleLight: "System ",
    titleHighlight: "Overview",
    bio: "Experienced in developing ",
    bioScalable: "scalable",
    bioAnd: " and ",
    bioSecure: "secure",
    bioRest:
      " systems using Laravel and Golang. Proficient in building RESTful APIs, payment gateway integration (Midtrans/Durianpay), IoT with MQTT, Worker, and Redis.",
    backendCore: "Backend Core",
    dataLayer: "Data Layer",
    cloudIot: "Cloud & IoT",
    education: "Education",
    certifications: "Certifications",
    eduTitle1: "Bachelor of Informatics Engineering",
    eduDesc1: "STIKI Malang · 2021–2025 · GPA 3.64",
    eduTitle2: "Computer & Network Engineering",
    eduDesc2: "SMKN 8 Malang · 2017–2020",
    certTitle1: "Database Programmer",
    certDesc1: "BNSP · Jul 2024",
    certTitle2: "Back End Dev & APIs",
    certDesc2: "freeCodeCamp · Jul 2025",
    stackModules: "Stack Modules",
    loaded: "loaded",
    networkTopology: "Network Topology",
  },
  services: {
    sectionTag: "// services.register()",
    titleLight: "Core ",
    titleHighlight: "Capabilities",
    subtitle: "> Specialized backend engineering services tailored for reliability and scale",
  },
  projects: {
    sectionTag: "// projects.deploy()",
    titleLight: "Selected ",
    titleHighlight: "Projects",
    subtitle: "> Production systems, IoT pipelines, and academic platforms I engineered",
    allCategories: "All",
    featured: "Featured",
    keyHighlights: "Key Architecture & Features",
    liveDemo: "Live Demo",
    sourceCode: "Repository",
    privateRepo: "Private / Internal",
  },
  experience: {
    sectionTag: "// experience.log",
    titleLight: "Work ",
    titleHighlight: "Experience",
    subtitle: "> Professional journey as a Back End & Web Developer",
    scrollHint: "Select a role or use Prev / Next to explore",
    impactLabel: "Key Impact",
    responsibilitiesLabel: "Core Responsibilities",
    overviewBtn: "Overview",
    prevBtn: "Previous",
    nextBtn: "Next",
    journeySummaryTitle: "3+ Years Building Production Backends",
    journeySummaryDesc:
      "From university academic ecosystems and provincial SME e-learning platforms to real-time MQTT IoT transaction engines—each role sharpened my focus on clean data modeling, resilient APIs, and low-latency background processing.",
  },
  contact: {
    sectionTag: "// connection.establish()",
    titleLight: "Let's ",
    titleHighlight: "Connect",
    subtitle: "> Open for new opportunities and collaborations",
    downloadResume: "Download Resume / CV",
    quickMessage: "Quick Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "your@email.com",
    messagePlaceholder: "Tell me about your project or opportunity...",
    sendMessage: "Send Message",
    sending: "Sending...",
    successMessage: "Message received! Thank you for reaching out.",
    errorMessage: "Failed to send message. Please check your inputs and try again.",
    availableForHire: "Available for hire",
    unavailableForHire: "Busy / Limited availability",
    footer: "Built with Next.js, GSAP & Tailwind",
  },
};

export default en;
