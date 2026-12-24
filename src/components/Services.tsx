"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  Server,
  CreditCard,
  Cpu,
  Database,
  Layout,
  ClipboardCheck,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ServiceItem } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  server: Server,
  "credit-card": CreditCard,
  cpu: Cpu,
  database: Database,
  layout: Layout,
  "clipboard-check": ClipboardCheck,
};

export default function Services({ services }: { services: ServiceItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, locale } = useLanguage();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-elem",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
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
      id="services"
      ref={sectionRef}
      className="py-24 bg-[#070712] text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[380px] h-[380px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="service-elem text-center mb-12">
          <span className="inline-block px-3 py-1 text-[10px] font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full tracking-wider uppercase mb-3">
            {t.services.sectionTag}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              {t.services.titleLight}
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {t.services.titleHighlight}
            </span>
          </h2>
          <p className="text-sm text-gray-400 font-mono max-w-xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((srv) => {
            const Icon = iconMap[srv.icon] ?? Server;
            return (
              <div
                key={srv.id}
                className="service-elem glass-panel rounded-2xl p-6 md:p-7 relative overflow-hidden group hover:bg-white/[0.04] hover:border-white/15 transition-colors duration-300"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${srv.accent} opacity-50 group-hover:opacity-100 transition-opacity`}
                />
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${srv.accent} shadow-lg flex-shrink-0 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold mb-2 text-white">
                      {srv.title[locale]}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">
                      {srv.description[locale]}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {srv.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] font-mono text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
