import type { Metadata } from "next";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { getMessages, getPortfolioData } from "@/lib/portfolio-store";
import PortalCmsClient from "@/components/PortalCmsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private Portal",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function HiddenPortalPage() {
  const authenticated = await isCmsAuthenticated();

  if (!authenticated) {
    return <PortalCmsClient initialAuthenticated={false} initialData={null} initialMessages={[]} />;
  }

  const [data, messages] = await Promise.all([getPortfolioData(), getMessages()]);

  return (
    <PortalCmsClient
      initialAuthenticated={true}
      initialData={data}
      initialMessages={messages}
    />
  );
}
