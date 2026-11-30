"use client";
import { useState } from "react";
import {
  Lock,
  LogOut,
  Save,
  Plus,
  Trash2,
  Mail,
  FolderKanban,
  Briefcase,
  User,
  Wrench,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type {
  ContactMessage,
  ExperienceItem,
  PortfolioData,
  ProjectItem,
} from "@/types/portfolio";

interface Props {
  initialAuthenticated: boolean;
  initialData: PortfolioData | null;
  initialMessages: ContactMessage[];
}

type Tab = "profile" | "projects" | "experiences" | "services" | "messages";

export default function PortalCmsClient({
  initialAuthenticated,
  initialData,
  initialMessages,
}: Props) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [accessKey, setAccessKey] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState<PortfolioData | null>(initialData);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [saveStatus, setSaveStatus] = useState<"" | "saving" | "saved" | "error">("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/portal-9x4k7m2p8q3v/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessKey }),
      });
      if (!res.ok) {
        setAuthError("Invalid access key.");
        setLoading(false);
        return;
      }
      const [dataRes, msgRes] = await Promise.all([
        fetch("/api/portal-9x4k7m2p8q3v/data"),
        fetch("/api/portal-9x4k7m2p8q3v/messages"),
      ]);
      if (dataRes.ok && msgRes.ok) {
        setData((await dataRes.json()) as PortfolioData);
        setMessages((await msgRes.json()) as ContactMessage[]);
        setAuthenticated(true);
        setAccessKey("");
      }
    } catch {
      setAuthError("Authentication request failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/portal-9x4k7m2p8q3v/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
    setMessages([]);
  }

  async function handleSave() {
    if (!data) return;
    setSaveStatus("saving");
    try {
      const res = await fetch("/api/portal-9x4k7m2p8q3v/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setSaveStatus(res.ok ? "saved" : "error");
      if (res.ok) {
        setTimeout(() => setSaveStatus(""), 3000);
      }
    } catch {
      setSaveStatus("error");
    }
  }

  async function markMessageRead(id: string) {
    const res = await fetch("/api/portal-9x4k7m2p8q3v/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read: true }),
    });
    if (res.ok) {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
    }
  }

  async function deleteMessage(id: string) {
    const res = await fetch(`/api/portal-9x4k7m2p8q3v/messages?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  }

  if (!authenticated || !data) {
    return (
      <main className="min-h-screen bg-[#070712] text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md glass-panel rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-blue-600/20 border border-blue-500/30">
              <Lock className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Restricted Portal</h1>
              <p className="text-xs font-mono text-gray-400">Enter access key to continue</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              required
              value={accessKey}
              onChange={(e) => setAccessKey(e.target.value)}
              placeholder="Access key..."
              className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-blue-500"
            />
            {authError && (
              <p className="text-xs font-mono text-red-400 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                {authError}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Unlock Portal"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  const unreadCount = messages.filter((m) => !m.read).length;

  function addProject() {
    if (!data) return;
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: "New Project",
      category: "Backend",
      description: { id: "Deskripsi proyek baru", en: "New project description" },
      highlights: { id: ["Fitur utama"], en: ["Key feature"] },
      tags: ["Laravel", "MySQL"],
      imageUrl: "/images/projects/new-project.jpg",
      repoUrl: "",
      liveUrl: "",
      featured: false,
    };
    setData({ ...data, projects: [newProj, ...data.projects] });
  }

  function addExperience() {
    if (!data) return;
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: { id: "Back End Developer", en: "Back End Developer" },
      company: "Company Name",
      period: { id: "2026 – Saat ini", en: "2026 – Present" },
      location: "Remote",
      description: { id: "Deskripsi peran", en: "Role description" },
      impact: { id: "Dampak utama", en: "Key impact" },
      responsibilities: { id: ["Tanggung jawab 1"], en: ["Responsibility 1"] },
      tags: ["Laravel", "Golang"],
      accent: "from-blue-500 to-cyan-400",
    };
    setData({ ...data, experiences: [newExp, ...data.experiences] });
  }

  return (
    <main className="min-h-screen bg-[#070712] text-white py-8 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="glass-panel rounded-2xl p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Portfolio CMS</h1>
            <p className="text-xs font-mono text-gray-400">
              Manage profile, projects, services, experiences & inbox
            </p>
          </div>
          <div className="flex items-center gap-3">
            {saveStatus === "saved" && (
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Saved
              </span>
            )}
            {saveStatus === "error" && (
              <span className="text-xs font-mono text-red-400">Save failed</span>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={saveStatus === "saving"}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saveStatus === "saving" ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-mono text-gray-300 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Lock
            </button>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: "profile" as const, label: "Profile", icon: User },
            { id: "projects" as const, label: `Projects (${data.projects.length})`, icon: FolderKanban },
            { id: "experiences" as const, label: `Experience (${data.experiences.length})`, icon: Briefcase },
            { id: "services" as const, label: `Services (${data.services.length})`, icon: Wrench },
            { id: "messages" as const, label: `Inbox (${unreadCount} unread)`, icon: Mail },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:text-white"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* PROFILE TAB */}
        {activeTab === "profile" && (
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold mb-2">Profile & Assets</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block space-y-1">
                <span className="text-xs font-mono text-gray-400">Full Name</span>
                <input
                  type="text"
                  value={data.profile.name}
                  onChange={(e) =>
                    setData({ ...data, profile: { ...data.profile, name: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-mono text-gray-400">Email</span>
                <input
                  type="email"
                  value={data.profile.email}
                  onChange={(e) =>
                    setData({ ...data, profile: { ...data.profile, email: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-mono text-gray-400">Avatar Path (in public/)</span>
                <input
                  type="text"
                  value={data.profile.avatarUrl}
                  onChange={(e) =>
                    setData({ ...data, profile: { ...data.profile, avatarUrl: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-mono"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-mono text-gray-400">CV File Path (in public/)</span>
                <input
                  type="text"
                  value={data.profile.cvUrl}
                  onChange={(e) =>
                    setData({ ...data, profile: { ...data.profile, cvUrl: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-mono"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-mono text-gray-400">GitHub URL</span>
                <input
                  type="url"
                  value={data.profile.socials.github}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: {
                        ...data.profile,
                        socials: { ...data.profile.socials, github: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-mono"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-mono text-gray-400">LinkedIn URL</span>
                <input
                  type="url"
                  value={data.profile.socials.linkedin}
                  onChange={(e) =>
                    setData({
                      ...data,
                      profile: {
                        ...data.profile,
                        socials: { ...data.profile.socials, linkedin: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-mono"
                />
              </label>
            </div>
            <label className="inline-flex items-center gap-2 pt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.profile.available}
                onChange={(e) =>
                  setData({ ...data, profile: { ...data.profile, available: e.target.checked } })
                }
              />
              <span className="text-sm">Available for hire</span>
            </label>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={addProject}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 rounded-xl text-xs font-mono cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>

            {data.projects.map((proj, idx) => (
              <div key={proj.id} className="glass-panel rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...proj, title: e.target.value };
                      setData({ ...data, projects: next });
                    }}
                    className="flex-1 px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-bold"
                  />
                  <select
                    value={proj.category}
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = {
                        ...proj,
                        category: e.target.value as ProjectItem["category"],
                      };
                      setData({ ...data, projects: next });
                    }}
                    className="px-3 py-2 bg-black/70 border border-white/10 rounded-lg text-xs font-mono"
                  >
                    <option value="Backend">Backend</option>
                    <option value="IoT">IoT</option>
                    <option value="Fullstack">Fullstack</option>
                    <option value="Academic">Academic</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setData({
                        ...data,
                        projects: data.projects.filter((p) => p.id !== proj.id),
                      })
                    }
                    className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer"
                    aria-label="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <textarea
                    rows={2}
                    value={proj.description.id}
                    placeholder="Deskripsi (ID)"
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = {
                        ...proj,
                        description: { ...proj.description, id: e.target.value },
                      };
                      setData({ ...data, projects: next });
                    }}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                  <textarea
                    rows={2}
                    value={proj.description.en}
                    placeholder="Description (EN)"
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = {
                        ...proj,
                        description: { ...proj.description, en: e.target.value },
                      };
                      setData({ ...data, projects: next });
                    }}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    value={proj.imageUrl}
                    placeholder="Image URL (/images/projects/...)"
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...proj, imageUrl: e.target.value };
                      setData({ ...data, projects: next });
                    }}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={proj.tags.join(", ")}
                    placeholder="Tags (comma separated)"
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = {
                        ...proj,
                        tags: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      };
                      setData({ ...data, projects: next });
                    }}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono"
                  />
                  <input
                    type="url"
                    value={proj.liveUrl}
                    placeholder="Live URL (optional)"
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...proj, liveUrl: e.target.value };
                      setData({ ...data, projects: next });
                    }}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono"
                  />
                  <input
                    type="url"
                    value={proj.repoUrl}
                    placeholder="Repo URL (optional)"
                    onChange={(e) => {
                      const next = [...data.projects];
                      next[idx] = { ...proj, repoUrl: e.target.value };
                      setData({ ...data, projects: next });
                    }}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EXPERIENCES TAB */}
        {activeTab === "experiences" && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={addExperience}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 rounded-xl text-xs font-mono cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Experience
            </button>

            {data.experiences.map((exp, idx) => (
              <div key={exp.id} className="glass-panel rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...exp, company: e.target.value };
                      setData({ ...data, experiences: next });
                    }}
                    className="flex-1 min-w-[200px] px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-bold"
                  />
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...exp, location: e.target.value };
                      setData({ ...data, experiences: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setData({
                        ...data,
                        experiences: data.experiences.filter((x) => x.id !== exp.id),
                      })
                    }
                    className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer"
                    aria-label="Delete experience"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={exp.role.id}
                    placeholder="Role (ID)"
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...exp, role: { ...exp.role, id: e.target.value } };
                      setData({ ...data, experiences: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    value={exp.role.en}
                    placeholder="Role (EN)"
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...exp, role: { ...exp.role, en: e.target.value } };
                      setData({ ...data, experiences: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                  <input
                    type="text"
                    value={exp.period.id}
                    placeholder="Period (ID)"
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...exp, period: { ...exp.period, id: e.target.value } };
                      setData({ ...data, experiences: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={exp.period.en}
                    placeholder="Period (EN)"
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = { ...exp, period: { ...exp.period, en: e.target.value } };
                      setData({ ...data, experiences: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono"
                  />
                  <textarea
                    rows={2}
                    value={exp.description.id}
                    placeholder="Deskripsi (ID)"
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = {
                        ...exp,
                        description: { ...exp.description, id: e.target.value },
                      };
                      setData({ ...data, experiences: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                  <textarea
                    rows={2}
                    value={exp.description.en}
                    placeholder="Description (EN)"
                    onChange={(e) => {
                      const next = [...data.experiences];
                      next[idx] = {
                        ...exp,
                        description: { ...exp.description, en: e.target.value },
                      };
                      setData({ ...data, experiences: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === "services" && (
          <div className="space-y-4">
            {data.services.map((srv, idx) => (
              <div key={srv.id} className="glass-panel rounded-2xl p-5 space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={srv.title.id}
                    onChange={(e) => {
                      const next = [...data.services];
                      next[idx] = { ...srv, title: { ...srv.title, id: e.target.value } };
                      setData({ ...data, services: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-bold"
                  />
                  <input
                    type="text"
                    value={srv.title.en}
                    onChange={(e) => {
                      const next = [...data.services];
                      next[idx] = { ...srv, title: { ...srv.title, en: e.target.value } };
                      setData({ ...data, services: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-sm font-bold"
                  />
                  <textarea
                    rows={2}
                    value={srv.description.id}
                    onChange={(e) => {
                      const next = [...data.services];
                      next[idx] = {
                        ...srv,
                        description: { ...srv.description, id: e.target.value },
                      };
                      setData({ ...data, services: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                  <textarea
                    rows={2}
                    value={srv.description.en}
                    onChange={(e) => {
                      const next = [...data.services];
                      next[idx] = {
                        ...srv,
                        description: { ...srv.description, en: e.target.value },
                      };
                      setData({ ...data, services: next });
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MESSAGES TAB */}
        {activeTab === "messages" && (
          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="glass-panel rounded-2xl p-8 text-center text-sm font-mono text-gray-400">
                No messages yet.
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`glass-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                    !msg.read ? "border-blue-500/40" : ""
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{msg.name}</span>
                      <span className="text-xs font-mono text-blue-400">{msg.email}</span>
                      {!msg.read && (
                        <span className="px-2 py-0.5 text-[10px] font-mono bg-blue-600 rounded-full">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-gray-500">
                      {new Date(msg.createdAt).toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-200 pt-1">{msg.message}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!msg.read && (
                      <button
                        type="button"
                        onClick={() => markMessageRead(msg.id)}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-mono cursor-pointer"
                      >
                        Mark Read
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteMessage(msg.id)}
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer"
                      aria-label="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
