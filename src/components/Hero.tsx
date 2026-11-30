"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ProfileData } from "@/types/portfolio";

const skills = [
  { label: "Laravel", color: "from-red-500 to-red-600" },
  { label: "Golang", color: "from-cyan-400 to-cyan-600" },
  { label: "JavaScript", color: "from-yellow-400 to-yellow-600" },
  { label: "Tailwind", color: "from-teal-400 to-teal-600" },
  { label: "React", color: "from-sky-400 to-sky-600" },
  { label: "Node.js", color: "from-green-500 to-green-700" },
];

export default function Hero({ profile }: { profile: ProfileData }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentRole, setCurrentRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const { t } = useLanguage();

  const roles = t.hero.roles;

  // Typing effect with proper cleanup for nested pause timer
  useEffect(() => {
    const safeIndex = roleIndex % roles.length;
    const role = roles[safeIndex] ?? "";
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    const tickTimer = setTimeout(
      () => {
        if (!isDeleting) {
          const next = role.substring(0, currentRole.length + 1);
          setCurrentRole(next);
          if (next.length >= role.length) {
            pauseTimer = setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          const next = currentRole.length > 0 ? currentRole.substring(0, currentRole.length - 1) : "";
          setCurrentRole(next);
          if (next.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );

    return () => {
      clearTimeout(tickTimer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [currentRole, isDeleting, roleIndex, roles]);

  // GSAP animations respecting prefers-reduced-motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-left > *", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      });

      gsap.from(".hero-right", {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.5,
      });

      gsap.from(".skill-badge", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "back.out(1.7)",
        delay: 0.8,
      });

      gsap.to(".float-icon-1", { y: -12, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".float-icon-2", { y: 10, duration: 3.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 0.5 });
      gsap.to(".float-icon-3", { y: -8, x: 5, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1 });
      gsap.to(".float-icon-4", { y: 8, x: -5, duration: 3.2, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 0.3 });
      gsap.to(".stat-card", { y: -6, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 0.5 });

      gsap.to(".glow-orb-1", { scale: 1.3, opacity: 0.6, duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".glow-orb-2", { scale: 1.2, opacity: 0.5, duration: 7, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1 });
      gsap.to(".glow-orb-3", { scale: 1.1, opacity: 0.4, duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 2 });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const nameParts = profile.name.split(" ");
  const firstLine = nameParts.slice(0, 2).join(" ");
  const secondLine = nameParts.slice(2).join(" ");

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-12"
      style={{
        background: "linear-gradient(135deg, #0a0a1a 0%, #0d0d2b 30%, #1a0a2e 60%, #0a0a1a 100%)",
      }}
    >
      {/* Aurora / glow orbs */}
      <div className="glow-orb-1 absolute top-0 left-1/3 w-[600px] h-[300px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="glow-orb-2 absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="glow-orb-3 absolute bottom-0 left-1/2 w-[500px] h-[250px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundSize: "40px 40px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-8">
        {/* LEFT COLUMN */}
        <div className="hero-left flex flex-col gap-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full w-fit">
            <span
              className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                profile.available ? "bg-green-400" : "bg-amber-400"
              }`}
            />
            <span className="text-xs text-gray-300 font-medium">
              {profile.available ? t.hero.available : t.hero.unavailable}
            </span>
          </div>

          <p className="text-gray-400 text-lg">{t.hero.greeting}</p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-white">
            {firstLine}
            {secondLine && (
              <>
                <br />
                {secondLine}
              </>
            )}
          </h1>

          <div className="text-xl sm:text-2xl font-semibold min-h-[2rem]" aria-live="polite">
            <span className="text-gray-400">{t.hero.iAmA}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              {currentRole}
            </span>
            <span className="animate-blink text-purple-400 ml-0.5" aria-hidden="true">|</span>
          </div>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill.label}
                className={`skill-badge px-4 py-1.5 text-xs font-semibold text-white rounded-full bg-gradient-to-r ${skill.color} shadow-lg`}
              >
                {skill.label}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.03]"
            >
              {t.hero.viewWork}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/25 text-white font-semibold rounded-xl transition-all duration-300"
            >
              {t.hero.letsTalk}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4 mt-3">
            <span className="text-xs text-gray-400">{t.hero.followMe}</span>
            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            )}
            {profile.socials.instagram && (
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            )}
            {profile.socials.x && (
              <a
                href={profile.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter) Profile"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN - Profile image & decorations */}
        <div className="hero-right relative flex items-center justify-center">
          {/* Code snippet floating card */}
          <div className="hidden sm:block absolute -top-4 right-4 sm:top-0 sm:right-8 lg:top-2 lg:right-0 z-20 bg-[#1e1e2e]/90 backdrop-blur-lg rounded-xl p-4 shadow-2xl border border-white/10 max-w-[260px]">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <pre className="text-xs font-mono leading-relaxed">
              <span className="text-purple-400">const</span>{" "}
              <span className="text-blue-300">developer</span>{" "}
              <span className="text-white">= {"{"}</span>{"\n"}
              {"  "}<span className="text-green-300">name</span>
              <span className="text-white">: </span>
              <span className="text-amber-300">&quot;Oki&quot;</span>
              <span className="text-white">,</span>{"\n"}
              {"  "}<span className="text-green-300">skills</span>
              <span className="text-white">: [</span>
              <span className="text-amber-300">&quot;Laravel&quot;</span>
              <span className="text-white">, </span>
              <span className="text-amber-300">&quot;Go&quot;</span>
              <span className="text-white">],</span>{"\n"}
              {"  "}<span className="text-green-300">passion</span>
              <span className="text-white">: </span>
              <span className="text-amber-300">&quot;∞&quot;</span>{"\n"}
              <span className="text-white">{"}"}</span>
            </pre>
          </div>

          {/* Profile image circle */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-[3px] shadow-2xl shadow-purple-500/20">
              <div className="w-full h-full rounded-full bg-[#0d0d2b] flex items-center justify-center overflow-hidden relative">
                {!avatarError && profile.avatarUrl ? (
                  <Image
                    src={profile.avatarUrl}
                    alt={profile.name}
                    fill
                    sizes="(max-width: 768px) 256px, 320px"
                    className="object-cover"
                    priority
                    onError={() => setAvatarError(true)}
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#131338] via-[#1a133d] to-[#0d0d2b] flex flex-col items-center justify-center">
                    <span className="text-5xl sm:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
                      OB
                    </span>
                    <span className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-widest">
                      Back End Dev
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Floating decoration icons */}
            <div className="float-icon-1 absolute -left-6 top-1/3 w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30" aria-hidden="true">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>

            <div className="float-icon-2 absolute -bottom-2 left-1/4 w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30" aria-hidden="true">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>

            <div className="float-icon-3 absolute -right-4 top-2/3 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center shadow-lg shadow-purple-500/30" aria-hidden="true">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>

            <div className="float-icon-4 absolute -top-4 left-1/4 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/30" aria-hidden="true">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
          </div>

          {/* Stats cards */}
          <div className="stat-card absolute bottom-2 left-0 sm:bottom-8 sm:left-4 bg-[#1a1a2e]/80 backdrop-blur-lg rounded-2xl px-5 py-3 border border-white/10 shadow-xl">
            <div className="text-2xl font-bold text-white">{profile.stats.projects}</div>
            <div className="text-xs text-gray-400">{t.hero.statProjects}</div>
          </div>

          <div className="stat-card absolute top-1/2 -right-2 sm:right-0 bg-[#1a1a2e]/80 backdrop-blur-lg rounded-2xl px-5 py-3 border border-white/10 shadow-xl">
            <div className="text-2xl font-bold text-white">{profile.stats.years}</div>
            <div className="text-xs text-gray-400">{t.hero.statYears}</div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-[#0a0a1a] to-transparent pointer-events-none" />
    </section>
  );
}
