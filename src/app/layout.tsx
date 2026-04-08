import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";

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
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{
        minHeight: "100vh",
        background: "#EEF2F5",
        fontFamily: "'Inter', sans-serif",
      }}>
        <Header />
        <main style={{
          position: "relative",
          zIndex: 1,
          padding: "28px 32px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}>
          {children}
        </main>
      </body>
    </html>
  );
}