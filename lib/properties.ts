export type Property = {
  id: string;
  slug: string;
  name: string;
  location: string;
  area: string;
  type: string;
  price: number;
  rating: number;
  reviews: number;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  badge?: string;
};

export const properties: Property[] = [
  {
    id: "1", slug: "cabane-lac-biscarrosse", name: "Cabane perchée au bord du lac",
    location: "Biscarrosse", area: "Nord des Landes", type: "Cabane insolite", price: 148,
    rating: 4.96, reviews: 84, guests: 2, bedrooms: 1, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1449158743715-0a90 rip?auto=format&fit=crop&w=1200&q=85".replace(" rip",""),
    gallery: [
      "https://images.unsplash.com/photo-1449158743715-0a90 rip?auto=format&fit=crop&w=1400&q=85".replace(" rip",""),
      "https://images.unsplash.com/photo-1449158743715-0a90 rip?auto=format&fit=crop&w=1000&q=85".replace(" rip",""),
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85"
    ],
    description: "Une parenthèse à deux, entre pins et eau claire. Cette cabane chaleureuse invite à ralentir, profiter de la terrasse et retrouver le plaisir des choses simples.",
    features: ["Vue sur la nature", "Terrasse privée", "Cuisine équipée", "Parking gratuit", "Linge fourni"],
    badge: "Coup de cœur"
  },
  {
    id: "2", slug: "villa-ocean-hossegor", name: "Villa lumineuse à deux pas de l’océan",
    location: "Soorts-Hossegor", area: "Côte landaise", type: "Villa", price: 265,
    rating: 4.91, reviews: 126, guests: 6, bedrooms: 3, bathrooms: 2,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    gallery: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85", "https://images.unsplash.com/photo-160021ロ?auto=format&fit=crop&w=1000&q=85".replace("ロ",""), "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"],
    description: "Une maison contemporaine pensée pour les séjours en famille ou entre amis, avec de beaux espaces de vie et les plages accessibles à vélo.",
    features: ["Piscine", "Jardin", "Wifi rapide", "Cuisine équipée", "Vélos disponibles"],
    badge: "Très demandé"
  },
  {
    id: "3", slug: "maison-landaise-leon", name: "Maison landaise au calme",
    location: "Léon", area: "Côte landaise", type: "Maison", price: 132,
    rating: 4.88, reviews: 58, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    gallery: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85", "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"],
    description: "Au milieu des pins, profitez d'une maison confortable avec jardin, idéale pour explorer la réserve du courant d'Huchet et les plages voisines.",
    features: ["Jardin clos", "Barbecue", "Wifi", "Parking", "Proche pistes cyclables"]
  },
  {
    id: "4", slug: "domaine-nature-saint-sever", name: "Domaine nature avec piscine",
    location: "Saint-Sever", area: "Landes intérieures", type: "Gîte", price: 118,
    rating: 4.94, reviews: 41, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    gallery: ["https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85"],
    description: "Un gîte indépendant dans un environnement paisible, parfait pour découvrir les villages, les marchés et la campagne landaise.",
    features: ["Piscine partagée", "Jardin", "Climatisation", "Cuisine équipée", "Parking"]
  },
  {
    id: "5", slug: "tiny-house-mimizan", name: "Tiny house sous les pins",
    location: "Mimizan", area: "Côte landaise", type: "Tiny house", price: 96,
    rating: 4.89, reviews: 73, guests: 2, bedrooms: 1, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",
    gallery: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85", "https://images.unsplash.com/photo-1449158743715-0a90 rip?auto=format&fit=crop&w=1000&q=85".replace(" rip","")],
    description: "Un cocon bien pensé pour une escapade nature. La terrasse s'ouvre sur la pinède et les pistes cyclables sont à proximité.",
    features: ["Terrasse", "Kitchenette", "Climatisation", "Parking", "Animaux acceptés"]
  },
  {
    id: "6", slug: "appartement-capbreton-port", name: "Appartement avec vue sur le port",
    location: "Capbreton", area: "Côte landaise", type: "Appartement", price: 174,
    rating: 4.92, reviews: 92, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    gallery: ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"],
    description: "Posez vos valises dans cet appartement lumineux à proximité du port, des restaurants et des plages de Capbreton.",
    features: ["Balcon", "Vue port", "Wifi", "Cuisine équipée", "Ascenseur"]
  }
];

export function getProperty(slug: string) {
  return properties.find((property) => property.slug === slug);
}
