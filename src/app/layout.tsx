import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anna Arteeva — Push pixels. Then push back.",
  description: "Anna Arteeva — designer, teacher, builder.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
