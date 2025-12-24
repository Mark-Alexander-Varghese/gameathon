import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cyberpunk Gameathon",
  description: "Identify yourself, Runner.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${orbitron.variable} antialiased bg-black text-white min-h-screen relative overflow-x-hidden`}
      >
        <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
        <main className="relative z-10 w-full min-h-screen flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
