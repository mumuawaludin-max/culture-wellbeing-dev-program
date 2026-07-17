import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const title = "Culture and Wellbeing Development Program | Fammi x The SWL";
const description =
  "Fammi x The SWL's assessment-based program for work pressure and team resilience: measured before the event, strengthened through applied workshops, and sustained through monitoring.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  applicationName: "Fammi x The SWL",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Fammi x The SWL",
    images: [
      {
        url: "/images/img-og.png",
        width: 512,
        height: 512,
        alt: "The Fammi logo.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/img-og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
