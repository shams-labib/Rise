import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/layouts/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rise at Seven | Search-first Creative Agency",
  description: "A recreation of the Rise at Seven homepage.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Navbar-ke ekhane rakha hoyeche jate eta children-er upor thake */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}
