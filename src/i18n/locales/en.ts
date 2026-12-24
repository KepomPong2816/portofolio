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
    crossDivBadge: string;
    crossDivText: string;
    backendCore: string;
    dataLayer: string;
    cloudIot: string;
    education: string;
    certifications: string;
    eduTitle1: string;
    eduDesc1: string;
    eduTitle2: string;
    eduDesc2: string;
    certActive: string;
    certVerify: string;
    communityEvents: string;
    viewCertificate: string;
    openOriginal: string;
    closeModal: string;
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
    showcaseTitle: string;
    showcaseSubtitle: string;
    privateWorkTitle: string;
    privateWorkSubtitle: string;
    allCategories: string;
    featured: string;
    keyHighlights: string;
    liveDemo: string;
    livePreview: string;
    comingSoon: string;
    comingSoonTarget: string;
    sourceCode: string;
    privateRepo: string;
    privateBadge: string;
    viewCaseStudy: string;
    caseStudyRole: string;
    caseStudyChallenge: string;
    caseStudyArchitecture: string;
    caseStudyImpact: string;
    closeModal: string;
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
    notConfiguredMessage: string;
    availableForHire: string;
    unavailableForHire: string;
    copyEmail: string;
    copied: string;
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
    subtitle: "Backend & Full-Stack",
  },
  hero: {
    available: "Available for freelance & full-time",
    unavailable: "Currently engaged on a project",
    greeting: "Hey there! I'm",
    iAmA: "I'm a ",
    roles: [
      "Backend & Full-Stack Developer",
      "Laravel PHP & Go Engineer",
      "IoT MQTT Systems Engineer",
      "PM, SA & QA Specialist",
    ],
    description:
      "Building scalable, secure systems end-to-end with Laravel PHP, Golang, Frontend, MQTT, and Redis—backed by initial project planning, PM, SA, QA, and 2 cross-division Software–Hardware IoT projects.",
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
    bio: "Experienced in delivering ",
    bioScalable: "scalable",
    bioAnd: " and ",
    bioSecure: "secure",
    bioRest:
      " applications end-to-end using Laravel PHP, Golang, and modern frontend tools—covering initial project planning, Project Management (PM), System Analysis (SA), QA testing, payment gateways (Midtrans/Durianpay), MQTT IoT, workers, and Redis.",
    crossDivBadge: "Cross-Division MQTT Highlight",
    crossDivText:
      "Hands-on experience across 2 cross-division collaboration projects between Software and Hardware teams using the MQTT protocol.",
    backendCore: "Backend & Web",
    dataLayer: "Data Layer",
    cloudIot: "Cloud & IoT",
    education: "Education",
    certifications: "Certifications",
    eduTitle1: "Bachelor of Informatics Engineering",
    eduDesc1: "STIKI Malang · 2021–2025 · GPA 3.64",
    eduTitle2: "Computer & Network Engineering",
    eduDesc2: "SMKN 8 Malang · 2017–2020",
    certActive: "Active",
    certVerify: "Verify",
    communityEvents: "Community & Events",
    viewCertificate: "View Certificate",
    openOriginal: "Open full size",
    closeModal: "Close",
    stackModules: "Stack Modules",
    loaded: "loaded",
    networkTopology: "Network Topology",
  },
  services: {
    sectionTag: "// services.register()",
    titleLight: "Core ",
    titleHighlight: "Capabilities",
    subtitle:
      "> End-to-end backend, full-stack, IoT MQTT, and project delivery capabilities",
  },
  projects: {
    sectionTag: "// projects.deploy()",
    titleLight: "Selected ",
    titleHighlight: "Projects",
    subtitle: "> Public live showcases and private production systems I engineered",
    showcaseTitle: "Public Showcase",
    showcaseSubtitle: "Projects ready to explore and upcoming public previews",
    privateWorkTitle: "Private / Work Projects (NDA)",
    privateWorkSubtitle: "Internal and client production systems with confidential source code",
    allCategories: "All",
    featured: "Featured",
    keyHighlights: "Key Architecture & Features",
    liveDemo: "Live Demo",
    livePreview: "Live Preview",
    comingSoon: "Coming Soon",
    comingSoonTarget: "Local Dev · Target: games.indratama.xyz",
    sourceCode: "Repository",
    privateRepo: "Private / Internal",
    privateBadge: "Private / NDA",
    viewCaseStudy: "View Case Study",
    caseStudyRole: "Role",
    caseStudyChallenge: "Challenge",
    caseStudyArchitecture: "Architecture & Solution",
    caseStudyImpact: "Impact",
    closeModal: "Close",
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
    journeySummaryTitle: "3+ Years Building Production Systems",
    journeySummaryDesc:
      "From university academic ecosystems and provincial SME e-learning platforms to 2 cross-division Software–Hardware MQTT IoT projects—combining solid backend engineering with full-stack delivery, planning, SA, PM, and QA.",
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
    successMessage: "Message sent! Thank you for reaching out.",
    errorMessage: "Failed to send message. Please check your inputs and try again.",
    notConfiguredMessage:
      "The contact form is not configured yet. Please reach out directly via the email card on the left.",
    availableForHire: "Available for hire",
    unavailableForHire: "Busy / Limited availability",
    copyEmail: "Copy email",
    copied: "Copied!",
    footer: "Built with Next.js, GSAP & Tailwind",
  },
};

export default en;
