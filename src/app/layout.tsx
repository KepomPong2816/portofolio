import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://porto.indratama.xyz"),
  title: {
    default: "Oki Bilal Indratama | Backend & Full-Stack Developer",
    template: "%s | Oki Bilal Indratama",
  },
  description:
    "Portofolio Oki Bilal Indratama — Backend & Full-Stack Developer berpengalaman dengan Laravel PHP, Golang, Frontend, IoT MQTT (kolaborasi Software & Hardware), serta Project Planning, PM, SA & QA.",
  keywords: [
    "Oki Bilal Indratama",
    "Backend Developer",
    "Full-Stack Developer",
    "Laravel PHP Developer",
    "Golang Developer",
    "MQTT IoT",
    "API Gateway",
    "System Analyst",
    "Project Manager",
    "Malang",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    title: "Oki Bilal Indratama | Backend & Full-Stack Developer",
    description:
      "Portofolio Backend & Full-Stack Developer — Laravel PHP, Golang, MQTT IoT, Payment Gateway, API Gateway, PM/SA/QA.",
    siteName: "Oki Bilal Indratama Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oki Bilal Indratama | Backend & Full-Stack Developer",
    description:
      "Portofolio Backend & Full-Stack Developer — Laravel PHP, Golang, MQTT IoT, Payment Gateway, API Gateway, PM/SA/QA.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
