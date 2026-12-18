import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHICKO TRADING VIEW | Global Market Analysis",
  description:
    "Explore forex, crypto, indices, gold and global financial markets with CHICKO TRADING VIEW.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
