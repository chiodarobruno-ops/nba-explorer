import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "NBA Explorer",
  description: "Browse NBA teams, players, and games.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-textPrimary min-h-screen">
        <div className="max-w-5xl mx-auto px-6">
          <Nav />
          <main className="py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
