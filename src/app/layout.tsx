import type { Metadata } from "next";
import { Geist_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "@/styles/global.scss";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PageLoader } from "@/components/ui/PageLoader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { MonochromeField } from "@/components/ui/MonochromeField";
import { PERSONAL_INFO } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://keshav-garg-portfolio.vercel.app"
  ),
  title: `${PERSONAL_INFO.name} — Frontend Developer | React.js & Interactive Web`,
  description:
    "Portfolio of Keshav Garg — Frontend Developer (React.js, JavaScript, Tailwind CSS, GSAP, Framer Motion) & CSE-AIML undergraduate at MAIT Delhi ('29). Open to Frontend Development Internships.",
  keywords: [
    "Keshav Garg",
    "Frontend Developer",
    "React.js Developer",
    "JavaScript",
    "Tailwind CSS",
    "MAIT Delhi",
    "Web Development Internship",
    "Competitive Programmer",
  ],
  authors: [{ name: PERSONAL_INFO.name }],
  openGraph: {
    title: `${PERSONAL_INFO.name} — Frontend Developer Portfolio`,
    description: PERSONAL_INFO.headline,
    type: "website",
    images: [
      {
        url: PERSONAL_INFO.photo,
        width: 874,
        height: 1080,
        alt: PERSONAL_INFO.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_INFO.name} — Frontend Developer`,
    description: PERSONAL_INFO.headline,
    images: [PERSONAL_INFO.photo],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${geistMono.variable}`}
    >
      <body className="bg-black text-white">
        <SmoothScrollProvider>
          <PageLoader />
          <ScrollProgress />
          <MonochromeField />
          <CustomCursor />
          <div className="noise-overlay" aria-hidden="true" />
          <div className="relative z-10">{children}</div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
