import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { getPortfolioData } from "@/lib/portfolio-store";

export const dynamic = "force-static";

export default async function Home() {
  const data = await getPortfolioData();

  const sameAs = Object.values(data.profile.socials).filter(Boolean);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: data.profile.name,
    url: "https://porto.indratama.xyz",
    jobTitle: "Backend & Full-Stack Developer",
    email: data.profile.email ? `mailto:${data.profile.email}` : undefined,
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Malang",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    knowsAbout: [
      "Laravel",
      "PHP",
      "Golang",
      "MQTT",
      "IoT",
      "REST API",
      "Payment Gateway",
      "MySQL",
      "Redis",
      "System Analysis",
      "Project Management",
      "Quality Assurance",
    ],
  };

  return (
    <main className="min-h-screen bg-[#0a0a1a] selection:bg-blue-500/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <Hero profile={data.profile} />
      <About
        certifications={data.certifications}
        communityEvents={data.communityEvents}
      />
      <Services services={data.services} />
      <Projects projects={data.projects} />
      <Experience experiences={data.experiences} />
      <Contact profile={data.profile} />
    </main>
  );
}
