import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import PointerFillEffect from "./components/PointerFillEffect";

// Shared metadata and app/favicon.ico appear in browser tabs/search previews; personalize before launch.
export const metadata: Metadata = {
  title: "Portfolio | Software Developer",
  description:
    "Professional software development portfolio showcasing modern web applications, AI integrations, and technology solutions.",
};
 
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // This shell wraps every route, so shared navigation and global effects belong here.
  return (
<html lang="en">
<body>
        <PointerFillEffect />
        <Navbar />
        {children}
</body>
</html>
  );
}
