"use client";
import { createContext, useContext, useEffect, useState } from "react";

type FavoriteContextType = { favorites: string[]; isFavorite: (id: string) => boolean; toggleFavorite: (id: string) => void };
const FavoriteContext = createContext<FavoriteContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => {
    try { setFavorites(JSON.parse(localStorage.getItem("escale-favorites") || "[]")); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem("escale-favorites", JSON.stringify(favorites)); }, [favorites]);
  const toggleFavorite = (id: string) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  return <FavoriteContext.Provider value={{ favorites, isFavorite: (id) => favorites.includes(id), toggleFavorite }}>{children}</FavoriteContext.Provider>;
}
export function useFavorites() {
  const context = useContext(FavoriteContext);
  if (!context) throw new Error("useFavorites doit être utilisé dans FavoritesProvider");
  return context;
}
