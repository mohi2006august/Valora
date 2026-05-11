import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valora — AI-Powered Invoice Tokenization Platform",
  description:
    "Tokenize verified invoices as NFTs on Polygon. AI risk scoring, DeFi funding pools, and instant liquidity for SMEs.",
  keywords: "valora, invoice tokenization, NFT, DeFi, blockchain, Polygon, AI risk scoring, SME financing",
  openGraph: {
    title: "Valora — AI Invoice Tokenization",
    description: "Revolutionizing SME financing through blockchain and AI",
    type: "website",
  },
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }}>{children}</body>
    </html>
  );
}
