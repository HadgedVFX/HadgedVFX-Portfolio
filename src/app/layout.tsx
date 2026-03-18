import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hadged - Video Editor & Content Creator",
  description:
    "Professional video editor and content creator specializing in gaming content and cinematic editing.",
  metadataBase: new URL("https://hadgedvfx.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
