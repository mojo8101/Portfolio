import type { Metadata } from "next";
import { Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import PointerFillEffect from "./components/PointerFillEffect";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

// Shared metadata and icons appear in browser tabs and search previews.
export const metadata: Metadata = {
  title: "Portfolio | Software Developer",
  description:
    "Professional software development portfolio showcasing modern web applications, AI integrations, and technology solutions.",
  icons: {
    icon: "/images/JB-logo.svg",
  },
};
 
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // This shell wraps every route, so shared navigation and global effects belong here.
  return (
<html lang="en" className={`${spaceGrotesk.variable} ${orbitron.variable}`}>
<body>
        <PointerFillEffect />
        <Navbar />
        {children}
</body>
</html>
  );
}
