import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { getPortfolioData } from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <main className="min-h-screen bg-[#0a0a1a] selection:bg-blue-500/30">
      <Navbar />
      <Hero profile={data.profile} />
      <About />
      <Services services={data.services} />
      <Projects projects={data.projects} />
      <Experience experiences={data.experiences} />
      <Contact profile={data.profile} />
    </main>
  );
}
