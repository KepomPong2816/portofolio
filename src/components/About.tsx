"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  Server,
  Database,
  Cloud,
  Code,
  Terminal,
  Cpu,
  Award,
  GraduationCap,
  ExternalLink,
  Users,
  Eye,
  X,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { CertificationItem, CommunityEventItem } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "Laravel PHP", color: "text-red-400 border-red-500/30" },
  { name: "Golang", color: "text-cyan-400 border-cyan-500/30" },
  { name: "PHP", color: "text-indigo-400 border-indigo-500/30" },
  { name: "React / Next.js", color: "text-sky-400 border-sky-500/30" },
  { name: "Tailwind CSS", color: "text-teal-400 border-teal-500/30" },
  { name: "JavaScript", color: "text-yellow-400 border-yellow-500/30" },
  { name: "Node.js", color: "text-green-400 border-green-500/30" },
  { name: "MQTT (SW-HW)", color: "text-emerald-400 border-emerald-500/30" },
  { name: "RESTful API", color: "text-emerald-400 border-emerald-500/30" },
  { name: "JWT", color: "text-pink-400 border-pink-500/30" },
  { name: "MySQL", color: "text-blue-400 border-blue-500/30" },
  { name: "Redis", color: "text-red-400 border-red-500/30" },
  { name: "AWS", color: "text-amber-400 border-amber-500/30" },
  { name: "Amazon S3", color: "text-orange-400 border-orange-500/30" },
  { name: "VPS", color: "text-violet-400 border-violet-500/30" },
  { name: "Project Planning", color: "text-purple-400 border-purple-500/30" },
  { name: "PM / SA", color: "text-fuchsia-400 border-fuchsia-500/30" },
  { name: "QA Testing", color: "text-rose-400 border-rose-500/30" },
];

function isLocalImage(url?: string): boolean {
  return Boolean(url && url.startsWith("/") && /\.(png|jpe?g|webp|gif)$/i.test(url));
}

export default function About({
  certifications,
  communityEvents,
}: {
  certifications: CertificationItem[];
  communityEvents: CommunityEventItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, locale } = useLanguage();
  const [previewCert, setPreviewCert] = useState<{
    title: string;
    subtitle: string;
    url: string;
  } | null>(null);

  const activeCerts = certifications.filter((c) => c.active);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewCert]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-elem",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              {t.about.titleLight}
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {t.about.titleHighlight}
            </span>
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
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold mb-2">Oki Bilal Indratama</h3>
                  <p className="text-sm text-gray-300 leading-relaxed font-mono">
                    <span className="text-gray-500">&gt;</span> {t.about.bio}
                    <span className="text-blue-400">{t.about.bioScalable}</span>
                    {t.about.bioAnd}
                    <span className="text-blue-400">{t.about.bioSecure}</span>
                    {t.about.bioRest}
                  </p>
                  <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5">
                    <Cpu className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 mb-0.5">
                        {t.about.crossDivBadge}
                      </p>
                      <p className="text-xs text-gray-200 leading-relaxed">
                        {t.about.crossDivText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: Server,
                  label: t.about.backendCore,
                  desc: "Laravel PHP · Go · Frontend",
                  color: "from-blue-500 to-cyan-400",
                  shadow: "shadow-blue-500/20",
                },
                {
                  icon: Database,
                  label: t.about.dataLayer,
                  desc: "MySQL · Redis · S3",
                  color: "from-purple-500 to-pink-400",
                  shadow: "shadow-purple-500/20",
                },
                {
                  icon: Cloud,
                  label: t.about.cloudIot,
                  desc: "MQTT (SW-HW) · AWS · VPS",
                  color: "from-emerald-500 to-teal-400",
                  shadow: "shadow-emerald-500/20",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="about-elem glass-panel p-5 rounded-2xl text-center group hover:bg-white/[0.04] transition-colors"
                >
                  <div
                    className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color} inline-flex mb-3 shadow-lg ${item.shadow}`}
                  >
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
                  {activeCerts.map((cert, idx) => (
                    <div
                      key={cert.id}
                      className={`border-l-2 pl-3 ${
                        idx === 0 ? "border-green-500/60" : "border-green-500/30"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm leading-snug">
                          {cert.title[locale]}
                        </h4>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex-shrink-0">
                          {t.about.certActive}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                        {cert.issuer} · {cert.issued[locale]}
                      </p>
                      {cert.validUntil && (
                        <p className="text-[10px] text-emerald-400/90 font-mono mt-0.5">
                          {cert.validUntil[locale]}
                        </p>
                      )}
                      {cert.credentialUrl &&
                        (isLocalImage(cert.credentialUrl) ? (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewCert({
                                title: cert.title[locale],
                                subtitle: `${cert.issuer} · ${cert.issued[locale]}`,
                                url: cert.credentialUrl as string,
                              })
                            }
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-blue-400 hover:text-blue-300 mt-1 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3 h-3" />
                            <span>{t.about.certVerify}</span>
                          </button>
                        ) : (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-blue-400 hover:text-blue-300 mt-1 transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>{t.about.certVerify}</span>
                          </a>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Community & Events */}
            {communityEvents.length > 0 && (
              <div className="about-elem glass-panel p-5 rounded-2xl">
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-400" />
                  <span>{t.about.communityEvents}</span>
                </h3>
                <div className="space-y-3">
                  {communityEvents.map((event) => (
                    <div
                      key={event.id}
                      className="border-l-2 border-purple-500/60 pl-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-semibold text-sm leading-snug">
                          {event.title[locale]}
                        </h4>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider bg-purple-500/15 text-purple-300 border border-purple-500/30 flex-shrink-0">
                          {event.role[locale]}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                        {event.organizer} · {event.date[locale]} · {event.location}
                      </p>
                      {event.certificateUrl &&
                        (isLocalImage(event.certificateUrl) ? (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewCert({
                                title: event.title[locale],
                                subtitle: `${event.organizer} · ${event.date[locale]}`,
                                url: event.certificateUrl as string,
                              })
                            }
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-blue-400 hover:text-blue-300 mt-1 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3 h-3" />
                            <span>{t.about.viewCertificate}</span>
                          </button>
                        ) : (
                          <a
                            href={event.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-blue-400 hover:text-blue-300 mt-1 transition-colors"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>{t.about.viewCertificate}</span>
                          </a>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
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
                  className={`px-3 py-1.5 bg-black/50 border rounded-lg text-xs font-mono hover:bg-white/5 transition-colors cursor-default ${skill.color}`}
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

      {/* Certificate Lightbox Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#0d0d1f] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-4 border-b border-white/10">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-white truncate">
                  {previewCert.title}
                </h3>
                <p className="text-[11px] font-mono text-gray-400 mt-0.5">
                  {previewCert.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={previewCert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-gray-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.about.openOriginal}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label={t.about.closeModal}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4 bg-black/50 flex items-center justify-center">
              <Image
                src={previewCert.url}
                alt={previewCert.title}
                width={1600}
                height={1131}
                className="max-h-[75vh] w-auto h-auto mx-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
