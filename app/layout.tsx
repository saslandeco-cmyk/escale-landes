import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { FavoritesProvider } from "@/components/FavoritesProvider";

export const metadata: Metadata = {
  title: "Escale Landes — Hébergements insolites & gîtes de charme en Nouvelle-Aquitaine",
  description: "Réservez en direct, sans commission, votre hébergement insolite ou votre gîte de charme avec spa ou piscine privée, partout en Nouvelle-Aquitaine.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><FavoritesProvider><Header/>{children}<footer className="site-footer"><div className="container footer-inner"><Link href="/" className="brand"><span className="brand-mark">✳</span><span>escale<span className="brand-accent">landes</span></span></Link><p>Le goût du Sud-Ouest, le plaisir de se retrouver.</p><span>© {new Date().getFullYear()} Escale Landes · Prototype</span></div></footer></FavoritesProvider></body></html>;
}
import Link from "next/link";
