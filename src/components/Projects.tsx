"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  Code2,
  Lock,
  CheckCircle2,
  Layers,
  Globe,
  Clock,
  BookOpen,
  X,
  UserCheck,
  AlertTriangle,
  Cpu,
  TrendingUp,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ProjectItem } from "@/types/portfolio";

const categories = ["All", "Backend", "IoT", "Fullstack", "Academic"] as const;

function ProjectCard({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  onOpenCaseStudy: (project: ProjectItem) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const { t, locale } = useLanguage();

  const isLive = project.visibility === "public" && project.status === "live";
  const isComingSoon =
    project.visibility === "public" && project.status === "coming-soon";
  const isPrivate = project.visibility === "private";

  return (
    <article className="glass-panel rounded-2xl overflow-hidden flex flex-col group hover:border-blue-500/30 transition-colors duration-300">
      {/* Thumbnail / Visual Header */}
      <div className="relative h-48 w-full bg-[#0d0d22] overflow-hidden border-b border-white/5">
        {!imgError && project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#0e122b] via-[#171132] to-[#0a0a1a] p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[10px] font-mono text-gray-500">
                {project.category.toLowerCase()}.service
              </span>
            </div>
            <div className="font-mono text-xs text-blue-300/80 space-y-1">
              <p className="text-gray-500">{"// "}{project.title}</p>
              <p>
                <span className="text-purple-400">stack</span>: [
                {project.tags
                  .slice(0, 3)
                  .map((tag) => `"${tag}"`)
                  .join(", ")}
                ]
              </p>
              {isLive && project.liveUrl && (
                <p className="text-emerald-400/90 text-[11px]">
                  status: &quot;online&quot;
                </p>
              )}
              {isComingSoon && (
                <p className="text-amber-400/90 text-[11px]">
                  status: &quot;local-dev&quot;
                </p>
              )}
            </div>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-black/70 backdrop-blur-md border border-white/10 rounded-full text-blue-300">
            {project.category}
          </span>
          {isLive && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-emerald-500/20 border border-emerald-500/40 backdrop-blur-md rounded-full text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {t.projects.livePreview}
            </span>
          )}
          {isComingSoon && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-amber-500/20 border border-amber-500/40 backdrop-blur-md rounded-full text-amber-300">
              <Clock className="w-3 h-3" />
              {t.projects.comingSoon}
            </span>
          )}
          {isPrivate && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-zinc-800/80 border border-white/15 backdrop-blur-md rounded-full text-gray-300">
              <Lock className="w-3 h-3" />
              {t.projects.privateBadge}
            </span>
          )}
          {project.featured && !isComingSoon && !isLive && (
            <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-blue-600/80 backdrop-blur-md rounded-full text-white">
              {t.projects.featured}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4">
          {project.description[locale]}
        </p>

        {/* Highlights */}
        {project.highlights[locale].length > 0 && (
          <div className="mb-5">
            <p className="text-[11px] font-mono uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              {t.projects.keyHighlights}
            </p>
            <ul className="space-y-1.5">
              {project.highlights[locale].map((item, idx) => (
                <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-white/5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] font-mono text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links / Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-white/5">
          <div className="flex flex-wrap items-center gap-3">
            {isLive && project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {t.projects.livePreview}
              </a>
            ) : null}

            {isComingSoon && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300/90">
                <Clock className="w-3.5 h-3.5" />
                {t.projects.comingSoonTarget}
              </span>
            )}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                {t.projects.sourceCode}
              </a>
            ) : null}

            {isPrivate && !project.liveUrl && !project.repoUrl && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500">
                <Lock className="w-3.5 h-3.5" />
                {t.projects.privateRepo}
              </span>
            )}
          </div>

          {project.caseStudy && (
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/15 border border-blue-500/30 text-xs font-medium text-blue-300 hover:bg-blue-500/25 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {t.projects.viewCaseStudy}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { t, locale } = useLanguage();

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const publicProjects = projects.filter((p) => p.visibility === "public");
  const privateProjects = projects.filter((p) => p.visibility === "private");

  const filteredPrivate =
    activeCategory === "All"
      ? privateProjects
      : privateProjects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 bg-[#0a0a1a] text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-[10px] font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full tracking-wider uppercase mb-3">
            {t.projects.sectionTag}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              {t.projects.titleLight}
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {t.projects.titleHighlight}
            </span>
          </h2>
          <p className="text-sm text-gray-400 font-mono max-w-xl mx-auto">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Sub-section 1: Public Showcase */}
        {publicProjects.length > 0 && (
          <div className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-3 border-b border-white/10">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-400" />
                  <span>{t.projects.showcaseTitle}</span>
                </h3>
                <p className="text-xs text-gray-400 font-mono mt-1">
                  {t.projects.showcaseSubtitle}
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-400/90">
                {publicProjects.length} showcase
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {publicProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenCaseStudy={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Sub-section 2: Private / Work Projects (NDA) */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-3 border-b border-white/10">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-400" />
                <span>{t.projects.privateWorkTitle}</span>
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1">
                {t.projects.privateWorkSubtitle}
              </p>
            </div>

            {/* Filter tabs for private work projects */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Private project categories"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20"
                        : "bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {cat === "All" ? t.projects.allCategories : cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPrivate.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && selectedProject.caseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#0d0d1f] border border-white/15 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-5 bg-[#0d0d1f]/95 backdrop-blur-md border-b border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-blue-500/15 border border-blue-500/30 rounded-full text-blue-300">
                    {selectedProject.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-zinc-800 border border-white/15 rounded-full text-gray-300">
                    <Lock className="w-3 h-3" />
                    {t.projects.privateBadge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projects.closeModal}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer flex-shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <p className="text-[11px] font-mono uppercase tracking-wider text-blue-400 mb-1.5 flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  {t.projects.caseStudyRole}
                </p>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedProject.caseStudy.role[locale]}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/[0.06] border border-amber-500/20">
                <p className="text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {t.projects.caseStudyChallenge}
                </p>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedProject.caseStudy.challenge[locale]}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-purple-500/[0.06] border border-purple-500/20">
                <p className="text-[11px] font-mono uppercase tracking-wider text-purple-300 mb-1.5 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  {t.projects.caseStudyArchitecture}
                </p>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedProject.caseStudy.architecture[locale]}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20">
                <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 mb-1.5 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {t.projects.caseStudyImpact}
                </p>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedProject.caseStudy.impact[locale]}
                </p>
              </div>

              {selectedProject.highlights[locale].length > 0 && (
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-blue-400" />
                    {t.projects.keyHighlights}
                  </p>
                  <ul className="space-y-1.5">
                    {selectedProject.highlights[locale].map((item, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-300 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-xs font-mono text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
