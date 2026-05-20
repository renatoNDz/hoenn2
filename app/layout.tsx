import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PokéLike — Hoenn",
  description: "Pokemon Roguelike — Hoenn Region",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
