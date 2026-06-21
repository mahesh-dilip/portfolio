import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maheshdilipprojects.vercel.app"),
  title: "Mahesh Dilip — Founding AI Engineer",
  description:
    "Founding AI Engineer building production multi-agent LLM systems. Took RevGeni from POC to production in 6 months as engineer #1.",
  openGraph: {
    title: "Mahesh Dilip — Founding AI Engineer",
    description:
      "Founding AI Engineer building production multi-agent LLM systems.",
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
      className={`${fraunces.variable} ${hanken.variable} ${jbMono.variable} antialiased`}
    >
      <body className="relative">{children}</body>
    </html>
  );
}
