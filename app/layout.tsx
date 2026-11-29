import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Do-U.com | Do-U Holdings, Inc.",
  description: "A Opportunity Connection Global",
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
