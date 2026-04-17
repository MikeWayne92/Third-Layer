import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MousePositionProvider } from "@/components/MousePositionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Third Layer Co. - Precision STL Files",
  description:
    "Premium STL files for 3D printing. Engineered for clean, reliable prints.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#132A13]">
        <MousePositionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MousePositionProvider>
      </body>
    </html>
  );
}
