import type { Metadata } from "next";
import { Sora } from "next/font/google";
// import { Space Grotesk } from "next/font/google";

import "./globals.css";
// import StarsCanvas from "@/components/main/StarBackground";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";

const sora = Sora({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Joan Njeri - Full Stack Developer | Web & Mobile",
  description: "Full-stack software engineer specializing in web and mobile development. Crafting scalable solutions with React, Next.js, React Native, and modern cloud technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.className} bg-[#030014] overflow-y-scroll overflow-x-hidden`}
      >
        {/* <StarsCanvas /> */}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
