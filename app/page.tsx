import Link from "next/link";
import { ArrowRight, ShieldCheck, Leaf, Sparkles, Waves, TreePine, Sun } from "lucide-react";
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
          <span className="eyebrow light-eyebrow"><span/> L'ART DE SÉJOURNER EN NOUVELLE-AQUITAINE</span>
          <h1>Un peu plus près<br/><em>de l'essentiel.</em></h1>
          <p>Des vacances qui ont le goût du Sud-Ouest. Trouvez le lieu parfait pour ralentir, respirer et profiter.</p>
          <SearchBar/>
          <div className="hero-note"><span><ShieldCheck size={15}/> Des hébergements sélectionnés</span><span><Leaf size={15}/> Le meilleur de la Nouvelle-Aquitaine</span></div>
        </div>
        <div className="hero-caption">Nouvelle-Aquitaine, France</div>
      </section>

      <section className="section container featured-section">
        <div className="section-heading"><div><span className="eyebrow">NOS ADRESSES DU MOMENT</span><h2>Des lieux qui font <em>du bien.</em></h2><p>Des hébergements choisis pour leur charme, leur cadre et leur accueil.</p></div><Link href="/logements" className="text-link">Voir tous les logements <ArrowRight size={17}/></Link></div>
        <div className="property-grid">{properties.slice(0,3).map((property) => <PropertyCard key={property.id} property={property}/>)}</div>
      </section>

      <section className="experience-section" id="experiences">
        <div className="container experience-inner">
          <div className="experience-copy"><span className="eyebrow">UNE DESTINATION, MILLE ENVIES</span><h2>La Nouvelle-Aquitaine,<br/><em>à votre rythme.</em></h2><p>De l'océan aux grands lacs, des vignobles aux villages de caractère, composez un séjour qui vous ressemble.</p><Link href="/logements" className="dark-button">Trouver mon séjour <ArrowRight size={17}/></Link></div>
          <div className="experience-tiles">
            <div className="experience-tile tile-ocean"><Waves/><span>La côte Atlantique</span><small>Pays Basque · Landes · Bassin d'Arcachon</small></div>
            <div className="experience-tile tile-forest"><TreePine/><span>Vignobles & grands fleuves</span><small>Bordeaux · Charente · Dordogne</small></div>
            <div className="experience-tile tile-sun"><Sun/><span>Terroirs & art de vivre</span><small>Périgord · Poitou · Limousin</small></div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading"><div><span className="eyebrow">POURQUOI ESCALE LANDES ?</span><h2>Plus qu'une réservation.</h2></div></div>
        <div className="benefit-grid"><div><span className="benefit-icon"><Sparkles/></span><h3>Des adresses singulières</h3><p>Une sélection de logements avec une vraie personnalité, du studio au séjour d'exception.</p></div><div><span className="benefit-icon"><ShieldCheck/></span><h3>Une expérience claire</h3><p>Des informations utiles, des tarifs lisibles et un parcours de réservation sans détour.</p></div><div><span className="benefit-icon"><Leaf/></span><h3>Un ancrage local</h3><p>Une plateforme dédiée au territoire et à celles et ceux qui le font vivre.</p></div></div>
      </section>
      <section className="host-cta" id="hosts"><div className="container host-cta-inner"><div><span className="eyebrow light-eyebrow">VOUS ÊTES HÉBERGEUR ?</span><h2>Faites découvrir<br/><em>votre coin de Nouvelle-Aquitaine.</em></h2></div><p>Rejoignez une plateforme locale pensée pour valoriser les hébergements et simplifier les séjours.</p><Link href="/inscription?role=hote" className="light-button">Présenter mon logement <ArrowRight size={17}/></Link></div></section>
    </main>
  </>;
}
