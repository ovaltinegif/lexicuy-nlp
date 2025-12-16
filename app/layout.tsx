import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lexicuy — NLP Text Analysis Toolkit",
  description:
    "A sophisticated natural language processing toolkit for sentiment analysis, entity recognition, and text insights.",
  keywords: [
    "NLP",
    "sentiment analysis",
    "text analysis",
    "named entity recognition",
    "AI",
  ],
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500;600&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
