import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CSS Leads — Pipeline Manager",
  description: "Lead pipeline management dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans">
        <Sidebar />
        <main className="ml-[260px] min-h-screen">
          <div className="px-8 py-8 max-w-[1600px]">{children}</div>
        </main>
      </body>
    </html>
  );
}
