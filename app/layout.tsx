import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://keona-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Keona Abad — Software Engineer",
  description:
    "Software engineer building full-stack applications, automation systems, and subscription software.",
  keywords: [
    "Keona Abad",
    "software engineer",
    "full-stack developer",
    "SaaS",
    "React",
    "Node.js",
    "TypeScript",
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/keona-portrait.png", apple: "/keona-portrait.png" },
  openGraph: {
    title: "Keona Abad — Software Engineer",
    description:
      "Full-stack applications, automation systems, and subscription software.",
    type: "website",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1748,
        height: 909,
        alt: "Keona Abad — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keona Abad — Software Engineer",
    description:
      "Full-stack applications, automation systems, and subscription software.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
