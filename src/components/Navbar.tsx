"use client";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const sectionIds = ["home", "about", "services", "projects", "experience", "contact"] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const { t, locale, setLocale } = useLanguage();

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a1a]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            OB
          </div>
          <div className="leading-tight">
            <span className="text-white font-semibold text-sm block">OkiBilal</span>
            <span className="text-gray-500 text-[10px] block">{t.nav.subtitle}</span>
          </div>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm transition-colors rounded-lg ${
                  isActive
                    ? "text-white bg-white/10 font-medium"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Language switcher - Segmented control */}
          <div className="flex items-center rounded-full bg-white/5 border border-white/10 p-0.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setLocale("id")}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                locale === "id"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm font-semibold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 rounded-full transition-all duration-200 cursor-pointer ${
                locale === "en"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm font-semibold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-medium rounded-full transition-all duration-300 shadow-lg shadow-blue-500/20"
          >
            {t.nav.hireMe}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0a0a1a]/95 backdrop-blur-xl border-t border-white/5 px-6 pb-6 pt-2">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-2.5 text-sm transition-colors border-b border-white/5 ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-mono">Bahasa / Language:</span>
              <div className="flex items-center rounded-full bg-white/5 border border-white/10 p-0.5 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setLocale("id")}
                  className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                    locale === "id"
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm font-semibold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
                    locale === "en"
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm font-semibold"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-medium rounded-full"
            >
              {t.nav.hireMe}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
