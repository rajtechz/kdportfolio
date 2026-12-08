import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://zaiba-alam.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zaiba Alam | Senior React Native Developer",
    template: "%s | Zaiba Alam",
  },
  description:
    "Portfolio of Zaiba Alam, a Senior React Native Developer with 4+ years of experience building scalable, high-performance Android and iOS applications.",
  keywords: [
    "Zaiba Alam",
    "Senior React Native Developer",
    "React Native Developer",
    "Mobile App Developer",
    "Android",
    "iOS",
    "TypeScript",
    "Redux Toolkit",
    "Firebase",
    "India",
  ],
  authors: [{ name: "Zaiba Alam" }],
  creator: "Zaiba Alam",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Zaiba Alam Portfolio",
    title: "Zaiba Alam | Senior React Native Developer",
    description:
      "Senior React Native Developer with 4+ years of experience building scalable, high-performance Android and iOS applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zaiba Alam | Senior React Native Developer",
    description:
      "Senior React Native Developer with 4+ years of experience building scalable Android and iOS applications.",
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
