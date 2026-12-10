"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Heart, House } from "lucide-react";
import { logout } from "@/lib/auth-actions";
import type { SessionUser } from "@/lib/auth";

export default function HeaderClient({ session }: { session: SessionUser | null }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand"><span className="brand-mark"><House size={19}/></span><span>escale<span className="brand-accent">landes</span></span></Link>
        <nav className={open ? "main-nav nav-open" : "main-nav"}>
          <Link href="/logements" onClick={() => setOpen(false)}>Tous les logements</Link>
          <a href="/#experiences" onClick={() => setOpen(false)}>Inspirations</a>
          <a href="/#hosts" onClick={() => setOpen(false)}>Devenir hôte</a>
        </nav>
        <div className="header-actions">
          <Link href="/favoris" className="favorites-link"><Heart size={17}/> Favoris</Link>
          {session ? (
            <>
              <Link href={session.role === "HOST" ? "/hote" : session.role === "ADMIN" ? "/admin" : "/compte"} className="favorites-link">
                {session.role === "HOST" ? "Tableau de bord" : session.role === "ADMIN" ? "Administration" : "Mon compte"}
              </Link>
              <form action={logout}>
                <button type="submit" className="favorites-link" style={{ border: 0, background: "none", cursor: "pointer" }}>Déconnexion</button>
              </form>
            </>
          ) : (
            <Link href="/connexion" className="favorites-link">Connexion</Link>
          )}
          <Link href="/logements" className="host-button">Explorer la région</Link>
          <button className="mobile-menu" aria-label="Ouvrir le menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </header>
  );
}
