"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Server, Database, Cloud, Code, Terminal, Cpu, Award, GraduationCap } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "PHP", color: "text-indigo-400 border-indigo-500/30" },
  { name: "Laravel", color: "text-red-400 border-red-500/30" },
  { name: "Golang", color: "text-cyan-400 border-cyan-500/30" },
  { name: "Node.js", color: "text-green-400 border-green-500/30" },
  { name: "JavaScript", color: "text-yellow-400 border-yellow-500/30" },
  { name: "MySQL", color: "text-blue-400 border-blue-500/30" },
  { name: "Redis", color: "text-red-400 border-red-500/30" },
  { name: "AWS", color: "text-amber-400 border-amber-500/30" },
  { name: "Amazon S3", color: "text-orange-400 border-orange-500/30" },
  { name: "VPS", color: "text-violet-400 border-violet-500/30" },
  { name: "RESTful API", color: "text-emerald-400 border-emerald-500/30" },
  { name: "MQTT", color: "text-teal-400 border-teal-500/30" },
  { name: "JWT", color: "text-pink-400 border-pink-500/30" },
  { name: "HTML5/CSS", color: "text-orange-400 border-orange-500/30" },
  { name: "Bootstrap", color: "text-purple-400 border-purple-500/30" },
  { name: "jQuery", color: "text-blue-400 border-blue-500/30" },
  { name: "AJAX", color: "text-sky-400 border-sky-500/30" },
  { name: "phpMyAdmin", color: "text-amber-400 border-amber-500/30" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-elem", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen py-24 flex items-center justify-center bg-black text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Section header */}
        <div className="about-elem mb-10 text-center">
          <span className="inline-block px-3 py-1 text-[10px] font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full tracking-wider uppercase mb-3">
            {t.about.sectionTag}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">{t.about.titleLight}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">{t.about.titleHighlight}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Col 1: About + Pillars */}
          <div className="lg:col-span-2 space-y-4">
            <div className="about-elem glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-blue-500/20 transition-colors">
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start gap-4 relative z-10">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex-shrink-0 shadow-lg shadow-blue-500/20">
                  <Terminal className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Oki Bilal Indratama</h3>
                  <p className="text-sm text-gray-300 leading-relaxed font-mono">
                    <span className="text-gray-500">&gt;</span> {t.about.bio}
                    <span className="text-blue-400">{t.about.bioScalable}</span>
                    {t.about.bioAnd}
                    <span className="text-blue-400">{t.about.bioSecure}</span>
                    {t.about.bioRest}
                  </p>
                </div>
              </div>
            </div>

            {/* 3 pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: Server, label: t.about.backendCore, desc: "Laravel · Golang · Node.js", color: "from-blue-500 to-cyan-400", shadow: "shadow-blue-500/20" },
                { icon: Database, label: t.about.dataLayer, desc: "MySQL · Redis · S3", color: "from-purple-500 to-pink-400", shadow: "shadow-purple-500/20" },
                { icon: Cloud, label: t.about.cloudIot, desc: "AWS · MQTT · VPS", color: "from-emerald-500 to-teal-400", shadow: "shadow-emerald-500/20" },
              ].map((item, i) => (
                <div key={i} className="about-elem glass-panel p-5 rounded-2xl text-center group hover:bg-white/[0.04] transition-all hover:scale-[1.02]">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color} inline-flex mb-3 shadow-lg ${item.shadow}`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-bold text-sm mb-1">{item.label}</h4>
                  <p className="text-[11px] text-gray-400 font-mono">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Education + Certs side by side */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="about-elem glass-panel p-5 rounded-2xl">
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-400" />
                  <span>{t.about.education}</span>
                </h3>
                <div className="space-y-3">
                  <div className="border-l-2 border-blue-500/60 pl-3">
                    <h4 className="font-semibold text-sm">{t.about.eduTitle1}</h4>
                    <p className="text-[11px] text-gray-400 font-mono">{t.about.eduDesc1}</p>
                  </div>
                  <div className="border-l-2 border-blue-500/30 pl-3">
                    <h4 className="font-semibold text-sm">{t.about.eduTitle2}</h4>
                    <p className="text-[11px] text-gray-400 font-mono">{t.about.eduDesc2}</p>
                  </div>
                </div>
              </div>
              <div className="about-elem glass-panel p-5 rounded-2xl">
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-green-400" />
                  <span>{t.about.certifications}</span>
                </h3>
                <div className="space-y-3">
                  <div className="border-l-2 border-green-500/60 pl-3">
                    <h4 className="font-semibold text-sm">{t.about.certTitle1}</h4>
                    <p className="text-[11px] text-gray-400 font-mono">
                      {t.about.certDesc1} <span className="text-green-400">✓</span>
                    </p>
                  </div>
                  <div className="border-l-2 border-green-500/30 pl-3">
                    <h4 className="font-semibold text-sm">{t.about.certTitle2}</h4>
                    <p className="text-[11px] text-gray-400 font-mono">
                      {t.about.certDesc2} <span className="text-green-400">✓</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Skills sidebar */}
          <div className="about-elem glass-panel p-5 rounded-2xl h-fit">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <Code className="w-4 h-4 text-green-400" />
              <span>{t.about.stackModules}</span>
              <span className="ml-auto text-[10px] font-mono text-gray-500">
                {skills.length} {t.about.loaded}
              </span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`px-3 py-1.5 bg-black/50 border rounded-lg text-xs font-mono hover:bg-white/5 hover:scale-105 transition-all cursor-default ${skill.color}`}
                >
                  {skill.name}
                </span>
              ))}
            </div>

            {/* Mini network visual */}
            <div className="mt-5 pt-4 border-t border-white/5">
              <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-3">
                {t.about.networkTopology}
              </h4>
              <div className="flex items-center justify-center gap-2">
                {[
                  { icon: Cpu, label: "Client" },
                  { icon: Server, label: "API" },
                  { icon: Database, label: "DB" },
                  { icon: Cloud, label: "Cloud" },
                ].map((node, i) => (
                  <div key={node.label} className="flex items-center gap-2">
                    <div className="flex flex-col items-center">
                      <div className="p-1.5 bg-white/5 border border-white/10 rounded-lg">
                        <node.icon className="w-3.5 h-3.5 text-gray-400" />
                      </div>
                      <span className="text-[9px] text-gray-400 mt-1">{node.label}</span>
                    </div>
                    {i < 3 && <div className="w-4 h-px bg-white/10 mb-3" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
