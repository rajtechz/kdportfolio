import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sonu-bharati.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sonu Bharati | Frontend / Full Stack Developer",
    template: "%s | Sonu Bharati",
  },
  description:
    "Portfolio of Sonu Bharati, a Frontend and Full Stack Developer experienced in React.js, React Native, TypeScript, and the MERN stack.",
  keywords: [
    "Sonu Bharati",
    "Frontend Developer",
    "Full Stack Developer",
    "React.js",
    "React Native",
    "MERN Stack",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "India",
  ],
  authors: [{ name: "Sonu Bharati" }],
  creator: "Sonu Bharati",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sonu Bharati Portfolio",
    title: "Sonu Bharati | Frontend / Full Stack Developer",
    description:
      "Frontend and Full Stack Developer experienced in responsive web applications and cross-platform mobile apps with React.js, React Native, and MERN stack.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sonu Bharati | Frontend / Full Stack Developer",
    description:
      "Frontend and Full Stack Developer experienced in React.js, React Native, TypeScript, and the MERN stack.",
  },
  robots: {
    index: true,
    follow: true,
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
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent-violet/25 selection:text-foreground">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-violet focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
