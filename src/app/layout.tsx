import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import GridBackground from "@/components/GridBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/fx/ScrollProgress";
import Preloader from "@/components/fx/Preloader";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arjun S Nair | Full-Stack AI Integration Developer",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  description:
    "Full Stack AI Integration Developer at IFOA building MERN platforms, real-time apps and LLM-powered features with React, Node.js, MongoDB, Socket.IO, WebRTC, Gemini and Groq.",
  authors: [{ name: "Arjun S Nair" }],
  keywords: [
    "Arjun S Nair",
    "Full-Stack Developer",
    "React.js",
    "Node.js",
    "MongoDB",
    "Web Developer",
    "Portfolio",
    "JavaScript",
    "Express.js",
    "Socket.IO",
    "WebRTC",
    "AI Integration",
    "LLM",
    "Gemini",
    "Groq",
  ],
  openGraph: {
    title: "Arjun S Nair | Full-Stack AI Integration Developer",
    description:
      "Full-stack developer building MERN platforms, real-time apps and practical AI features.",
    type: "website",
    locale: "en_US",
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
      suppressHydrationWarning
      className={`${hankenGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-hanken">
        <SmoothScroll>
          <Preloader />
          <ScrollProgress />
          <CustomCursor />
          <GridBackground />
          <Navbar />
          <main className="grow relative z-20">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
