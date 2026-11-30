"use client";
import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Code2, Lock, CheckCircle2, Layers } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ProjectItem } from "@/types/portfolio";

const categories = ["All", "Backend", "IoT", "Fullstack", "Academic"] as const;

function ProjectCard({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);
  const { t, locale } = useLanguage();

  return (
    <article className="glass-panel rounded-2xl overflow-hidden flex flex-col group hover:border-blue-500/30 transition-all duration-300">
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
              <span className="text-[10px] font-mono text-gray-500">{project.category.toLowerCase()}.service</span>
            </div>
            <div className="font-mono text-xs text-blue-300/80 space-y-1">
              <p className="text-gray-500">{"// "}{project.title}</p>
              <p>
                <span className="text-purple-400">stack</span>: [{project.tags.slice(0, 3).map((tag) => `"${tag}"`).join(", ")}]
              </p>
            </div>
          </div>
        )}

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider bg-black/70 backdrop-blur-md border border-white/10 rounded-full text-blue-300">
            {project.category}
          </span>
          {project.featured && (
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

        {/* Links */}
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {t.projects.liveDemo}
            </a>
          ) : null}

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

          {!project.liveUrl && !project.repoUrl && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-500">
              <Lock className="w-3.5 h-3.5" />
              {t.projects.privateRepo}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects({ projects }: { projects: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const { t } = useLanguage();

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 bg-[#0a0a1a] text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-10">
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

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" role="tablist" aria-label="Project categories">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
