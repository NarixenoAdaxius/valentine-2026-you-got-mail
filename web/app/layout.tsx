import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "You Got Mail | Valentine 2026",
  description: "A cute Valentine's letter just for you!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
