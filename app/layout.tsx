import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import LenisProvider from "@/components/layout/LenisProvider";
import PageTransition from "@/components/layout/PageTransition";
import CursorFollower from "@/components/layout/CursorFollower";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});


export const metadata: Metadata = {
  title: "Paras Nikum — Software Engineer",
  description:
    "Paras Nikum is a software engineer building backend systems, developer tools and full-stack products.",
  keywords: [
    "Paras Nikum",
    "Software Engineer",
    "Backend Developer",
    "Full Stack Developer",
    "Node.js",
    "TypeScript",
    "Next.js",
    "Pune",
  ],
  authors: [{ name: "Paras Nikum" }],
  openGraph: {
    title: "Paras Nikum — Software Engineer",
    description:
      "Selected software projects, backend engineering work and product experiments by Paras Nikum.",
    type: "website",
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
      className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="bg-[#F6F5F1] text-[#24231F] min-h-screen">
        <LenisProvider>
          <Navbar />
          <CursorFollower />
          <PageTransition>
            <main id="main-content" className="min-h-screen">{children}</main>
          </PageTransition>
        </LenisProvider>
      </body>
    </html>
  );
}
