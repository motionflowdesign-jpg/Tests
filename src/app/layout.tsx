import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "US License Practice Tests — TLC, CDL, Class D & More",
  description:
    "Free practice tests for US driving licenses. Prepare for TLC, CDL, Class D, Motorcycle and more with realistic quiz questions and instant feedback.",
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
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border py-6 text-center text-sm text-muted">
          <div className="max-w-6xl mx-auto px-4">
            <p>US License Practice Tests &mdash; For educational purposes only.</p>
            <p className="mt-1">
              Questions are for practice and may not reflect the actual exam.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
