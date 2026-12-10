import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, Sparkles, Waves, TreePine, Flower2 } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import PropertyCard from "@/components/PropertyCard";
import { listProperties } from "@/lib/properties";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const properties = await listProperties();
  return <>

    <main>
      <section className="hero">
        <div className="hero-image"/>
        <div className="container hero-content">
          <span className="eyebrow light-eyebrow"><span/> HÉBERGEMENTS INSOLITES & GÎTES DE CHARME · NOUVELLE-AQUITAINE</span>
          <h1>Un peu plus près<br/><em>de l'essentiel.</em></h1>
          <p>Cabanes, tiny houses et gîtes de caractère avec spa ou piscine privée. Réservez en direct, sans commission, partout en Nouvelle-Aquitaine.</p>
          <SearchBar/>
          <div className="hero-note"><span><ShieldCheck size={15}/> Réservation 100% directe</span><span><Leaf size={15}/> Spa & piscine privée sélectionnés</span></div>
        </div>
        <div className="hero-caption">Nouvelle-Aquitaine, France</div>
      </section>

      <section className="section container featured-section">
        <div className="section-heading"><div><span className="eyebrow">NOS ADRESSES DU MOMENT</span><h2>Des lieux qui font <em>du bien.</em></h2><p>Des hébergements choisis pour leur charme, leur cadre et leur accueil.</p></div><Link href="/logements" className="text-link">Voir tous les logements <ArrowRight size={17}/></Link></div>
        <div className="property-grid">{properties.slice(0,3).map((property) => <PropertyCard key={property.id} property={property}/>)}</div>
      </section>

      <section className="experience-section" id="experiences">
        <div className="container experience-inner">
          <div className="experience-copy"><span className="eyebrow">TROIS FAÇONS DE S&apos;ÉVADER</span><h2>Le charme,<br/><em>sous toutes ses formes.</em></h2><p>Des cabanes perchées aux maisons avec spa privé, chaque logement est choisi pour son caractère et son confort, partout en Nouvelle-Aquitaine.</p><Link href="/logements" className="dark-button">Trouver mon séjour <ArrowRight size={17}/></Link></div>
          <div className="experience-tiles">
            <div className="experience-tile tile-ocean"><Waves/><span>Piscine privée</span><small>Villas & maisons avec piscine</small></div>
            <div className="experience-tile tile-forest"><TreePine/><span>Hébergements insolites</span><small>Cabanes · tiny houses · lodges</small></div>
            <div className="experience-tile tile-sun"><Flower2/><span>Spa & bien-être</span><small>Jacuzzi, sauna et hammam privés</small></div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading"><div><span className="eyebrow">POURQUOI ESCALE LANDES ?</span><h2>Plus qu'une réservation.</h2></div></div>
        <div className="benefit-grid"><div><span className="benefit-icon"><Sparkles/></span><h3>Des adresses singulières</h3><p>Une sélection de cabanes, gîtes et maisons de charme, chacune avec sa propre personnalité.</p></div><div><span className="benefit-icon"><ShieldCheck/></span><h3>Réservation 100% directe</h3><p>Aucune commission cachée : un contact direct avec votre hôte et des tarifs transparents.</p></div><div><span className="benefit-icon"><Leaf/></span><h3>Un ancrage local</h3><p>Une plateforme dédiée au territoire et à celles et ceux qui le font vivre.</p></div></div>
      </section>
      <section className="host-cta" id="hosts"><div className="container host-cta-inner"><div><span className="eyebrow light-eyebrow">VOUS ÊTES HÉBERGEUR ?</span><h2>Faites découvrir<br/><em>votre hébergement d&apos;exception.</em></h2></div><p>Rejoignez une plateforme dédiée aux hébergements insolites et aux gîtes de charme avec spa ou piscine privée.</p><Link href="/inscription?role=hote" className="light-button">Présenter mon logement <ArrowRight size={17}/></Link></div></section>
    </main>
  </>;
}
