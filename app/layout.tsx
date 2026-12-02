import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

 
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
  return (
<html lang="en">
<body>
        <Navbar />
        {children}
</body>
</html>
  );
}
