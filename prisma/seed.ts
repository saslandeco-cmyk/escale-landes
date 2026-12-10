import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

const DEMO_PASSWORD = "motdepasse123";

const demoProperties = [
  {
    slug: "cabane-lac-biscarrosse", name: "Cabane perchée au bord du lac",
    location: "Biscarrosse", area: "Nord des Landes", type: "Logement insolite", price: 148,
    rating: 4.96, reviews: 84, guests: 2, bedrooms: 1, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Une parenthèse à deux, entre pins et eau claire. Cette cabane chaleureuse invite à ralentir, profiter du spa extérieur et retrouver le plaisir des choses simples.",
    features: ["Vue sur la nature", "Terrasse privée", "Spa privé", "Cuisine équipée", "Parking gratuit", "Linge fourni"],
    freeCancellation: true,
    badge: "Coup de cœur",
  },
  {
    slug: "villa-ocean-hossegor", name: "Villa lumineuse à deux pas de l’océan",
    location: "Soorts-Hossegor", area: "Côte landaise", type: "Villa", price: 265,
    rating: 4.91, reviews: 126, guests: 6, bedrooms: 3, bathrooms: 2,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Une maison contemporaine pensée pour les séjours en famille ou entre amis, avec piscine et spa privés, et les plages accessibles à vélo.",
    features: ["Piscine privée", "Spa privé", "Jardin", "Wifi rapide", "Cuisine équipée", "Vélos disponibles", "Siège de douche", "Baignoire avec barre d'appui"],
    freeCancellation: true,
    badge: "Très demandé",
  },
  {
    slug: "maison-landaise-leon", name: "Maison landaise au calme",
    location: "Léon", area: "Côte landaise", type: "Maison", price: 132,
    rating: 4.88, reviews: 58, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Au milieu des pins, profitez d'une maison confortable avec jardin, idéale pour explorer la réserve du courant d'Huchet et les plages voisines.",
    features: ["Jardin clos", "Barbecue", "Wifi", "Parking", "Proche pistes cyclables", "Logement entier situé au rez-de-chaussée", "Douche à l'italienne"],
    freeCancellation: false,
    badge: null,
  },
  {
    slug: "domaine-nature-saint-sever", name: "Domaine nature avec piscine",
    location: "Saint-Sever", area: "Landes intérieures", type: "Gîte", price: 118,
    rating: 4.94, reviews: 41, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Un gîte indépendant dans un environnement paisible, parfait pour découvrir les villages, les marchés et la campagne landaise.",
    features: ["Piscine partagée", "Jardin", "Climatisation", "Cuisine équipée", "Parking", "Accès de plain-pied", "Toilettes surélevées", "Logement entier accessible en fauteuil roulant"],
    freeCancellation: true,
    badge: null,
  },
  {
    slug: "tiny-house-mimizan", name: "Tiny house sous les pins",
    location: "Mimizan", area: "Côte landaise", type: "Tiny house", price: 96,
    rating: 4.89, reviews: 73, guests: 2, bedrooms: 1, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Un cocon bien pensé pour une escapade nature. La terrasse s'ouvre sur la pinède et les pistes cyclables sont à proximité.",
    features: ["Terrasse", "Kitchenette", "Climatisation", "Parking", "Animaux acceptés"],
    freeCancellation: false,
    badge: null,
  },
  {
    slug: "appartement-capbreton-port", name: "Appartement avec vue sur le port",
    location: "Capbreton", area: "Côte landaise", type: "Gîte", price: 174,
    rating: 4.92, reviews: 92, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Posez vos valises dans cet appartement lumineux à proximité du port, des restaurants et des plages de Capbreton.",
    features: ["Balcon", "Vue port", "Wifi", "Cuisine équipée", "Ascenseur", "Lavabo bas adapté aux personnes à mobilité réduite", "Toilettes avec barres d'appui", "Étages supérieurs accessibles par ascenseur"],
    freeCancellation: false,
    badge: null,
  },
  {
    slug: "maison-vigneron-margaux", name: "Maison de vigneron au cœur du Médoc",
    location: "Margaux", area: "Gironde", type: "Maison", price: 210,
    rating: 4.93, reviews: 67, guests: 6, bedrooms: 3, bathrooms: 2,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Une maison de maître entourée de vignes, avec piscine et spa privés, à deux pas des grands châteaux du Médoc et à 30 minutes de Bordeaux.",
    features: ["Piscine privée", "Spa privé", "Jardin", "Cave à vin", "Cuisine équipée", "Parking", "Wifi"],
    freeCancellation: true,
    badge: "Coup de cœur",
  },
  {
    slug: "appartement-la-rochelle-port", name: "Appartement face au Vieux-Port",
    location: "La Rochelle", area: "Charente-Maritime", type: "Gîte", price: 156,
    rating: 4.87, reviews: 104, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Un appartement lumineux avec vue sur le Vieux-Port de La Rochelle, à deux pas des tours historiques et de l'île de Ré.",
    features: ["Vue sur le port", "Wifi", "Cuisine équipée", "Balcon", "Parking"],
    freeCancellation: false,
    badge: null,
  },
  {
    slug: "villa-biarritz-ocean", name: "Villa basque avec vue sur l'océan",
    location: "Biarritz", area: "Pays Basque", type: "Villa", price: 295,
    rating: 4.95, reviews: 83, guests: 6, bedrooms: 3, bathrooms: 2,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Une villa au style basque authentique, avec piscine et spa privés face à l'océan, à quelques minutes des plages de Biarritz et de ses spots de surf.",
    features: ["Vue mer", "Piscine privée", "Spa privé", "Terrasse privée", "Parking", "Wifi rapide"],
    freeCancellation: true,
    badge: "Très demandé",
  },
  {
    slug: "maison-hotes-perigord", name: "Maison en pierre au cœur du Périgord",
    location: "Sarlat-la-Canéda", area: "Dordogne", type: "Maison d'hôtes", price: 128,
    rating: 4.9, reviews: 52, guests: 4, bedrooms: 2, bathrooms: 1,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    ],
    description: "Une maison en pierre typique du Périgord noir, à proximité de Sarlat et des châteaux de la vallée de la Dordogne.",
    features: ["Jardin", "Piscine partagée", "Barbecue", "Parking", "Cuisine équipée"],
    freeCancellation: true,
    badge: null,
  },
];

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  const host = await prisma.user.upsert({
    where: { email: "hote.demo@escalelandes.fr" },
    update: {},
    create: { email: "hote.demo@escalelandes.fr", name: "Camille (hôte démo)", role: "HOST", passwordHash },
  });

  const traveler = await prisma.user.upsert({
    where: { email: "voyageur.demo@escalelandes.fr" },
    update: {},
    create: { email: "voyageur.demo@escalelandes.fr", name: "Lucas (voyageur démo)", role: "TRAVELER", passwordHash },
  });

  await prisma.user.upsert({
    where: { email: "admin.demo@escalelandes.fr" },
    update: {},
    create: { email: "admin.demo@escalelandes.fr", name: "Admin Escale Landes", role: "ADMIN", passwordHash },
  });

  const createdProperties = [];
  for (const property of demoProperties) {
    const row = await prisma.property.upsert({
      where: { slug: property.slug },
      update: { freeCancellation: property.freeCancellation, features: JSON.stringify(property.features), type: property.type, description: property.description },
      create: {
        hostId: host.id,
        slug: property.slug,
        name: property.name,
        location: property.location,
        area: property.area,
        type: property.type,
        price: property.price,
        rating: property.rating,
        reviews: property.reviews,
        guests: property.guests,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        image: property.image,
        gallery: JSON.stringify(property.gallery),
        description: property.description,
        features: JSON.stringify(property.features),
        freeCancellation: property.freeCancellation,
        badge: property.badge,
      },
    });
    createdProperties.push(row);
  }

  const existingBookings = await prisma.booking.count();
  if (existingBookings === 0 && createdProperties.length >= 2) {
    const inTwoWeeks = new Date(Date.now() + 14 * 86400000);
    const inThreeWeeks = new Date(Date.now() + 21 * 86400000);
    const inFiveWeeks = new Date(Date.now() + 35 * 86400000);
    const inSixWeeks = new Date(Date.now() + 42 * 86400000);

    await prisma.booking.create({
      data: {
        propertyId: createdProperties[0].id,
        userId: traveler.id,
        checkIn: inTwoWeeks,
        checkOut: inThreeWeeks,
        guests: 2,
        totalPrice: createdProperties[0].price * 7,
        status: "CONFIRMED",
      },
    });

    await prisma.booking.create({
      data: {
        propertyId: createdProperties[1].id,
        userId: traveler.id,
        checkIn: inFiveWeeks,
        checkOut: inSixWeeks,
        guests: 2,
        totalPrice: createdProperties[1].price * 7,
        status: "PENDING",
      },
    });
  }

  console.log("Seed terminé.");
  console.log(`Compte hôte démo : hote.demo@escalelandes.fr / ${DEMO_PASSWORD}`);
  console.log(`Compte voyageur démo : voyageur.demo@escalelandes.fr / ${DEMO_PASSWORD}`);
  console.log(`Compte admin démo : admin.demo@escalelandes.fr / ${DEMO_PASSWORD}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
