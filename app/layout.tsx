import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { FavoritesProvider } from "@/components/FavoritesProvider";

export const metadata: Metadata = {
  title: "Escale Landes — Locations de vacances en Nouvelle-Aquitaine",
  description: "Trouvez votre prochain séjour en Nouvelle-Aquitaine : maisons, villas, gîtes et logements insolites sélectionnés pour vous.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><FavoritesProvider><Header/>{children}<footer className="site-footer"><div className="container footer-inner"><Link href="/" className="brand"><span className="brand-mark">✳</span><span>escale<span className="brand-accent">landes</span></span></Link><p>Le goût du Sud-Ouest, le plaisir de se retrouver.</p><span>© {new Date().getFullYear()} Escale Landes · Prototype</span></div></footer></FavoritesProvider></body></html>;
}
import Link from "next/link";
