import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata = {
  metadataBase: new URL("https://your-portfolio.vercel.app"),

  title: {
    default: "Akriti Shrivastava | Frontend Developer",
    template: "%s | Akriti Shrivastava",
  },

  description:
    "Akriti Shrivastava is a Frontend Developer experienced in building responsive websites using HTML, CSS, JavaScript, React, Next.js and CMS platforms.",

  keywords: [
    "Akriti Shrivastava",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "WordPress Developer",
    "HubSpot CMS Developer",
    "Sanity CMS",
  ],

  authors: [{ name: "Akriti Shrivastava" }],

  openGraph: {
    title: "Akriti Shrivastava | Frontend Developer",
    description:
      "Explore my frontend development projects, skills and professional experience.",
    siteName: "Akriti Shrivastava Portfolio",
    type: "website",
    images: ["/og-image.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "Akriti Shrivastava | Frontend Developer",
    description:
      "Frontend Developer portfolio showcasing projects and experience.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
