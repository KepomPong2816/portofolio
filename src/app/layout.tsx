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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://okibilal.dev"),
  title: {
    default: "Oki Bilal Indratama | Back End Developer",
    template: "%s | Oki Bilal Indratama",
  },
  description:
    "Portofolio Oki Bilal Indratama — Back End Developer berpengalaman dalam sistem scalable dan aman menggunakan Laravel, Golang, MQTT, Redis, dan AWS.",
  keywords: [
    "Oki Bilal Indratama",
    "Back End Developer",
    "Laravel Developer",
    "Golang Developer",
    "MQTT IoT",
    "REST API",
    "Malang",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    title: "Oki Bilal Indratama | Back End Developer",
    description:
      "Portofolio Back End Developer — Laravel, Golang, MQTT IoT, Payment Gateway, & Redis.",
    siteName: "Oki Bilal Indratama Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oki Bilal Indratama | Back End Developer",
    description:
      "Portofolio Back End Developer — Laravel, Golang, MQTT IoT, Payment Gateway, & Redis.",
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
