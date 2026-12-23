import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aigentryx | AI Automation & Client Booking Agency",
  description:
    "AI automation and conversion systems for growing businesses. Reply in 60 seconds, qualify leads, and book more calls automatically.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#4785FF] selection:text-white">
        {children}
      </body>
    </html>
  );
}
