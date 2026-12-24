"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  Mail,
  FileText,
  ArrowUpRight,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { ProfileData } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-3.8 5.5 5.5 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.6 5 2 5 2a5.5 5.5 0 0 0-.1 3.8A5.5 5.5 0 0 0 3.4 9.6c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Contact({ profile }: { profile: ProfileData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { t, locale } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorDetail, setErrorDetail] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-elem",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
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

  const links = [
    {
      href: profile.email ? `mailto:${profile.email}` : "",
      icon: Mail,
      label: "Email",
      desc: profile.email,
      accent: "from-blue-500 to-cyan-400",
      external: false,
    },
    {
      href: profile.socials.linkedin,
      icon: LinkedinIcon,
      label: "LinkedIn",
      desc: profile.socials.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      accent: "from-sky-500 to-blue-400",
      external: true,
    },
    {
      href: profile.socials.github,
      icon: GithubIcon,
      label: "GitHub",
      desc: profile.socials.github.replace(/^https?:\/\/(www\.)?/, ""),
      accent: "from-purple-500 to-pink-400",
      external: true,
    },
    {
      href: profile.socials.instagram,
      icon: InstagramIcon,
      label: "Instagram",
      desc: profile.socials.instagram.replace(/^https?:\/\/(www\.)?/, ""),
      accent: "from-pink-500 to-orange-400",
      external: true,
    },
  ].filter((link) => Boolean(link.href));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorDetail("");

    if (website.trim().length > 0) {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      setErrorDetail(t.contact.notConfiguredMessage);
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: `Portfolio Contact: ${name}`,
        }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorDetail(data.message || t.contact.errorMessage);
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorDetail(t.contact.errorMessage);
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen pt-24 pb-10 flex flex-col justify-between bg-black text-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-5xl relative z-10 my-auto">
        {/* Section header */}
        <div className="contact-elem text-center mb-10">
          <span className="inline-block px-3 py-1 text-[10px] font-mono text-purple-400 bg-purple-500/10 border border-purple-500/20 rounded-full tracking-wider uppercase mb-3">
            {t.contact.sectionTag}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              {t.contact.titleLight}
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {t.contact.titleHighlight}
            </span>
          </h2>
          <p className="text-sm text-gray-400 font-mono max-w-md mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Left: Contact links */}
          <div className="space-y-3">
            {links.map((link) =>
              link.label === "Email" ? (
                <div
                  key={link.label}
                  className="contact-elem group glass-panel flex items-center gap-3 p-5 rounded-2xl transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  <a
                    href={link.href}
                    className="flex items-center gap-4 flex-1 min-w-0"
                  >
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${link.accent} shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}
                    >
                      <link.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold">{link.label}</p>
                      <p className="text-xs text-gray-400 font-mono truncate">
                        {link.desc}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t.contact.copyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-gray-300 hover:text-white transition-colors cursor-pointer flex-shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300 hidden sm:inline">
                          {t.contact.copied}
                        </span>
                      </>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="contact-elem group glass-panel flex items-center gap-4 p-5 rounded-2xl transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${link.accent} shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}
                  >
                    <link.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold">{link.label}</p>
                    <p className="text-xs text-gray-400 font-mono truncate">
                      {link.desc}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
                </a>
              )
            )}

            {/* Resume download (shown only when a CV file URL is configured) */}
            {Boolean(profile.cvUrl) && (
              <a
                href={profile.cvUrl}
                download
                className="contact-elem flex items-center justify-center gap-3 p-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-2xl transition-colors duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
              >
                <FileText className="w-5 h-5 text-white" />
                <span className="text-sm font-bold">
                  {t.contact.downloadResume}
                </span>
              </a>
            )}
          </div>

          {/* Right: Quick message form (Web3Forms) */}
          <div className="contact-elem glass-panel rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2 relative z-10">
              <Send className="w-4 h-4 text-blue-400" />
              <span>{t.contact.quickMessage}</span>
            </h3>
            <form className="space-y-3 relative z-10" onSubmit={handleSubmit}>
              {/* Honeypot field hidden from real users */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  {t.contact.namePlaceholder}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-500 font-mono focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="sr-only">
                  {t.contact.emailPlaceholder}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-500 font-mono focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="sr-only">
                  {t.contact.messagePlaceholder}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder:text-gray-500 font-mono focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>{t.contact.successMessage}</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-mono">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorDetail}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/50 rounded-xl text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
              >
                <span>
                  {status === "submitting"
                    ? t.contact.sending
                    : t.contact.sendMessage}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Location bar */}
        <div className="contact-elem glass-panel rounded-2xl p-4 mt-5 flex flex-wrap items-center justify-center gap-3">
          <MapPin className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-mono text-gray-400">
            {profile.location[locale]}
          </span>
          <span
            className={`w-2 h-2 rounded-full animate-pulse ml-1 ${
              profile.available ? "bg-green-500" : "bg-amber-500"
            }`}
          />
          <span
            className={`text-[10px] font-mono ${
              profile.available ? "text-green-400" : "text-amber-400"
            }`}
          >
            {profile.available
              ? t.contact.availableForHire
              : t.contact.unavailableForHire}
          </span>
        </div>
      </div>

      <footer className="border-t border-white/5 mt-12 pt-6 text-center relative z-10">
        <p className="text-gray-500 text-xs font-mono">
          © {new Date().getFullYear()} {profile.name} — {t.contact.footer}
        </p>
      </footer>
    </section>
  );
}
