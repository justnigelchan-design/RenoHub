import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RenoHub – Find Your Perfect Interior Designer",
  description:
    "Singapore's anonymous renovation marketplace. Get quotes from top interior designers — your identity stays private until you're ready.",
  keywords: "interior design, renovation, Singapore, HDB, condo, quotes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
