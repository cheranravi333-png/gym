import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Pulse Fitness | Train With Purpose", description: "Premium coaching, an electric community, and everything you need to show up stronger every day.", keywords: ["gym", "fitness", "Sholinghur", "personal training"] };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
