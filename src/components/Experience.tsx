"use client";
import { useState, useCallback, useEffect } from "react";
import {
  Briefcase,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  LayoutGrid,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ExperienceItem } from "@/types/portfolio";

export default function Experience({ experiences }: { experiences: ExperienceItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t, locale } = useLanguage();

  const totalSlides = experiences.length + 1; // 0 = overview, 1..N = details

  const goToSlide = useCallback(
    (idx: number) => {
      if (idx < 0) setCurrentIndex(0);
      else if (idx >= totalSlides) setCurrentIndex(totalSlides - 1);
      else setCurrentIndex(idx);
    },
    [totalSlides]
  );

  // Keyboard navigation when user is interacting with the section
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const section = document.getElementById("experience");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4;
      if (!inView) return;

      if (e.key === "ArrowRight") goToSlide(currentIndex + 1);
      else if (e.key === "ArrowLeft") goToSlide(currentIndex - 1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, goToSlide]);

  return (
    <section
      id="experience"
      className="min-h-screen py-20 bg-black text-white relative overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent z-20" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Top Navigation Bar inside Experience */}
      <div className="container mx-auto px-6 max-w-6xl relative z-20 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              currentIndex === 0
                ? "bg-blue-600/30 text-blue-300 border border-blue-500/40"
                : "bg-white/5 text-gray-400 border border-white/10 hover:text-white"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            {t.experience.overviewBtn}
          </button>

          {/* Clickable progress indicators (visible on mobile & desktop) */}
          <div className="flex items-center gap-1.5 ml-2" role="tablist" aria-label="Experience slides">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={currentIndex === idx}
                aria-label={idx === 0 ? t.experience.overviewBtn : `Experience ${idx}`}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx
                    ? "w-7 bg-gradient-to-r from-blue-400 to-purple-500"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Prev / Next Controls */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-gray-500 mr-2">
            {String(currentIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => goToSlide(currentIndex - 1)}
            disabled={currentIndex === 0}
            aria-label={t.experience.prevBtn}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-300 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{t.experience.prevBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => goToSlide(currentIndex + 1)}
            disabled={currentIndex === totalSlides - 1}
            aria-label={t.experience.nextBtn}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-gray-300 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <span className="hidden sm:inline">{t.experience.nextBtn}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Slider Viewport */}
      <div className="w-full overflow-hidden relative z-10">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {/* Slide 0: Intro + Career Narrative + Interactive Role List */}
          <div className="w-full flex-shrink-0 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-block px-3 py-1 text-[10px] font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full tracking-wider uppercase mb-4">
                  {t.experience.sectionTag}
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                    {t.experience.titleLight}
                  </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                    {t.experience.titleHighlight}
                  </span>
                </h2>
                <p className="text-sm text-gray-400 font-mono mb-6">
                  {t.experience.subtitle}
                </p>

                {/* Career Narrative Card */}
                <div className="glass-panel rounded-2xl p-5 mb-6 border-l-2 border-l-blue-500">
                  <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    {t.experience.journeySummaryTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {t.experience.journeySummaryDesc}
                  </p>
                </div>

                <p className="text-xs font-mono text-gray-500">
                  &gt; {t.experience.scrollHint}
                </p>
              </div>

              {/* Clickable role list */}
              <div className="space-y-3">
                {experiences.map((exp, idx) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => goToSlide(idx + 1)}
                    className="w-full text-left glass-panel rounded-xl p-4 flex items-center gap-4 group hover:bg-white/[0.06] hover:border-blue-500/30 transition-all cursor-pointer"
                  >
                    <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${exp.accent} flex-shrink-0 shadow-lg`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{exp.role[locale]}</p>
                      <p className="text-[11px] text-gray-400 font-mono truncate">{exp.company}</p>
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono flex-shrink-0 hidden sm:inline">
                      {exp.period[locale].split("–")[0].trim()}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Slides 1..N: Experience Details */}
          {experiences.map((exp, i) => (
            <div key={exp.id} className="w-full flex-shrink-0 px-6 flex items-center justify-center relative">
              <div className="hidden lg:block absolute left-10 top-1/2 -translate-y-1/2 text-[180px] font-black leading-none text-white/[0.025] select-none pointer-events-none">
                0{i + 1}
              </div>

              <div className="w-full max-w-3xl">
                <div className="glass-panel rounded-2xl p-6 sm:p-8 md:p-10 relative overflow-hidden">
                  <div className={`absolute -top-24 -right-24 w-56 h-56 bg-gradient-to-br ${exp.accent} opacity-10 blur-3xl rounded-full pointer-events-none`} />
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${exp.accent} opacity-70`} />

                  <div className="relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-5">
                      <div className={`p-3.5 rounded-xl bg-gradient-to-br ${exp.accent} shadow-lg w-fit flex-shrink-0`}>
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-1">{exp.role[locale]}</h3>
                        <p className={`text-base sm:text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r ${exp.accent}`}>
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5 mb-5 font-mono text-xs">
                      <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-300">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" /> {exp.period[locale]}
                      </span>
                      <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-300">
                        <MapPin className="w-3.5 h-3.5 text-purple-400" /> {exp.location}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-5">
                      {exp.description[locale]}
                    </p>

                    {/* Impact highlight */}
                    {exp.impact?.[locale] && (
                      <div className="mb-5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-blue-400 mb-1">
                          {t.experience.impactLabel}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-300">{exp.impact[locale]}</p>
                      </div>
                    )}

                    {/* Responsibilities */}
                    {exp.responsibilities?.[locale]?.length > 0 && (
                      <div className="mb-6">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2">
                          {t.experience.responsibilitiesLabel}
                        </p>
                        <ul className="space-y-1.5">
                          {exp.responsibilities[locale].map((resp, idx) => (
                            <li key={idx} className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-mono text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
