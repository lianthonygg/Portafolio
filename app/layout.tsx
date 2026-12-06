import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://lianthonygg.vercel.app"),
  title: "Li Anthony Gómez | Full Stack Developer",
  description:
    "Full Stack Developer building digital products, web platforms and mobile applications with a focus on robust engineering and intuitive interfaces.",
  openGraph: {
    title: "Li Anthony Gómez | Full Stack Developer",
    description: "Engineering digital experiences. Building products from idea to launch.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
